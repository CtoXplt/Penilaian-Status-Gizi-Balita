from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, UploadFile, File
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import numpy as np
from openpyxl import load_workbook
import io
import requests

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI()
api_router = APIRouter(prefix="/api")

# Models
class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    email: str
    name: str
    picture: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class UserSession(BaseModel):
    model_config = ConfigDict(extra="ignore")
    user_id: str
    session_token: str
    expires_at: datetime
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Balita(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    nama: str
    umur_bulan: int
    jenis_kelamin: str
    bb_u: float
    tb_u: float
    bb_tb: float
    muac: float
    konsumsi: float
    skor_topsis: Optional[float] = None
    kategori: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class BalitaCreate(BaseModel):
    nama: str
    umur_bulan: int
    jenis_kelamin: str
    bb_u: float
    tb_u: float
    bb_tb: float
    muac: float
    konsumsi: float

class SessionResponse(BaseModel):
    session_token: str

# Auth helpers
async def get_current_user(request: Request) -> Optional[User]:
    session_token = request.cookies.get('session_token')
    if not session_token:
        auth_header = request.headers.get('Authorization', '')
        if auth_header.startswith('Bearer '):
            session_token = auth_header[7:]
    
    if not session_token:
        return None
    
    session = await db.user_sessions.find_one({"session_token": session_token})
    if not session:
        return None
    
    if datetime.fromisoformat(session['expires_at']) < datetime.now(timezone.utc):
        return None
    
    user_doc = await db.users.find_one({"id": session["user_id"]})
    if not user_doc:
        return None
    
    user_doc.pop('_id', None)
    return User(**user_doc)

# Auth Routes
@api_router.post("/auth/session")
async def create_session(request: Request, response: Response):
    session_id = request.headers.get('X-Session-ID')
    if not session_id:
        raise HTTPException(status_code=400, detail="X-Session-ID header required")
    
    try:
        external_response = requests.get(
            "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data",
            headers={"X-Session-ID": session_id},
            timeout=10
        )
        external_response.raise_for_status()
        session_data = external_response.json()
    except Exception as e:
        logging.error(f"Error fetching session data: {e}")
        raise HTTPException(status_code=401, detail="Invalid session")
    
    user_id = session_data['id']
    session_token = session_data['session_token']
    
    existing_user = await db.users.find_one({"email": session_data['email']})
    if not existing_user:
        user_doc = {
            "id": user_id,
            "email": session_data['email'],
            "name": session_data['name'],
            "picture": session_data.get('picture', ''),
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        await db.users.insert_one(user_doc)
    
    expires_at = datetime.now(timezone.utc) + timedelta(days=7)
    session_doc = {
        "user_id": user_id,
        "session_token": session_token,
        "expires_at": expires_at.isoformat(),
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.user_sessions.insert_one(session_doc)
    
    response.set_cookie(
        key="session_token",
        value=session_token,
        httponly=True,
        secure=True,
        samesite="none",
        max_age=7*24*60*60,
        path="/"
    )
    
    return {"session_token": session_token}

@api_router.get("/auth/me")
async def get_me(request: Request):
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return user

@api_router.post("/auth/logout")
async def logout(request: Request, response: Response):
    session_token = request.cookies.get('session_token')
    if session_token:
        await db.user_sessions.delete_one({"session_token": session_token})
    response.delete_cookie("session_token", path="/")
    return {"message": "Logged out"}

# Balita Routes
@api_router.post("/balita", response_model=Balita)
async def create_balita(input: BalitaCreate, request: Request):
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    balita_dict = input.model_dump()
    balita_obj = Balita(**balita_dict)
    
    doc = balita_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.balita.insert_one(doc)
    return balita_obj

@api_router.get("/balita", response_model=List[Balita])
async def get_balita(request: Request):
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    balita_list = await db.balita.find({}, {"_id": 0}).to_list(1000)
    
    for item in balita_list:
        if isinstance(item['created_at'], str):
            item['created_at'] = datetime.fromisoformat(item['created_at'])
    
    return balita_list

@api_router.get("/balita/{balita_id}", response_model=Balita)
async def get_balita_by_id(balita_id: str, request: Request):
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    balita = await db.balita.find_one({"id": balita_id}, {"_id": 0})
    if not balita:
        raise HTTPException(status_code=404, detail="Balita not found")
    
    if isinstance(balita['created_at'], str):
        balita['created_at'] = datetime.fromisoformat(balita['created_at'])
    
    return balita

@api_router.put("/balita/{balita_id}", response_model=Balita)
async def update_balita(balita_id: str, input: BalitaCreate, request: Request):
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    existing = await db.balita.find_one({"id": balita_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Balita not found")
    
    update_data = input.model_dump()
    await db.balita.update_one({"id": balita_id}, {"$set": update_data})
    
    updated = await db.balita.find_one({"id": balita_id}, {"_id": 0})
    if isinstance(updated['created_at'], str):
        updated['created_at'] = datetime.fromisoformat(updated['created_at'])
    
    return updated

@api_router.delete("/balita/{balita_id}")
async def delete_balita(balita_id: str, request: Request):
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    result = await db.balita.delete_one({"id": balita_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Balita not found")
    
    return {"message": "Balita deleted"}

# Excel Upload
@api_router.post("/balita/upload-excel")
async def upload_excel(file: UploadFile = File(...), request: Request = None):
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    if not file.filename.endswith('.xlsx'):
        raise HTTPException(status_code=400, detail="File must be .xlsx format")
    
    try:
        contents = await file.read()
        wb = load_workbook(filename=io.BytesIO(contents))
        ws = wb.active
        
        success_count = 0
        failed_count = 0
        
        for row in ws.iter_rows(min_row=2, values_only=True):
            try:
                if not row[0]:
                    continue
                
                balita_data = BalitaCreate(
                    nama=str(row[0]),
                    umur_bulan=int(row[1]),
                    jenis_kelamin=str(row[2]),
                    bb_u=float(row[3]),
                    tb_u=float(row[4]),
                    bb_tb=float(row[5]),
                    muac=float(row[6]),
                    konsumsi=float(row[7])
                )
                
                balita_obj = Balita(**balita_data.model_dump())
                doc = balita_obj.model_dump()
                doc['created_at'] = doc['created_at'].isoformat()
                
                await db.balita.insert_one(doc)
                success_count += 1
            except Exception as e:
                failed_count += 1
                logging.error(f"Error processing row: {e}")
        
        return {
            "message": "Upload completed",
            "success": success_count,
            "failed": failed_count
        }
    except Exception as e:
        logging.error(f"Error uploading Excel: {e}")
        raise HTTPException(status_code=400, detail=f"Error processing Excel file: {str(e)}")

# Perhitungan Entropi + TOPSIS
@api_router.post("/hitung")
async def hitung_topsis(request: Request):
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    balita_list = await db.balita.find({}, {"_id": 0}).to_list(1000)
    
    if len(balita_list) == 0:
        raise HTTPException(status_code=400, detail="No data available")
    
    # Build decision matrix
    matrix = []
    for b in balita_list:
        matrix.append([b['bb_u'], b['tb_u'], b['bb_tb'], b['muac'], b['konsumsi']])
    
    X = np.array(matrix, dtype=float)
    n, m = X.shape
    
    # Entropy method for weights
    X_sum = X.sum(axis=0)
    X_sum[X_sum == 0] = 1  # Avoid division by zero
    P = X / X_sum
    
    k = 1 / np.log(n) if n > 1 else 1
    
    with np.errstate(divide='ignore', invalid='ignore'):
        entropy = -k * np.sum(P * np.log(P + 1e-10), axis=0)
    
    entropy = np.nan_to_num(entropy)
    d = 1 - entropy
    weights = d / d.sum()
    
    # TOPSIS
    X_norm = X / np.sqrt((X ** 2).sum(axis=0))
    V = X_norm * weights
    
    A_plus = V.max(axis=0)
    A_minus = V.min(axis=0)
    
    D_plus = np.sqrt(((V - A_plus) ** 2).sum(axis=1))
    D_minus = np.sqrt(((V - A_minus) ** 2).sum(axis=1))
    
    scores = D_minus / (D_plus + D_minus + 1e-10)
    
    # Update database with scores and categories
    for i, balita in enumerate(balita_list):
        score = float(scores[i])
        
        if score >= 0.80:
            kategori = "Gizi Baik"
        elif score >= 0.60:
            kategori = "Berisiko Kurang"
        elif score >= 0.40:
            kategori = "Gizi Kurang"
        else:
            kategori = "Gizi Buruk"
        
        await db.balita.update_one(
            {"id": balita['id']},
            {"$set": {"skor_topsis": score, "kategori": kategori}}
        )
    
    return {
        "message": "Calculation completed",
        "weights": weights.tolist(),
        "count": len(balita_list)
    }

# Dashboard stats
@api_router.get("/stats")
async def get_stats(request: Request):
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    total = await db.balita.count_documents({})
    gizi_baik = await db.balita.count_documents({"kategori": "Gizi Baik"})
    berisiko = await db.balita.count_documents({"kategori": "Berisiko Kurang"})
    kurang = await db.balita.count_documents({"kategori": "Gizi Kurang"})
    buruk = await db.balita.count_documents({"kategori": "Gizi Buruk"})
    
    balita_list = await db.balita.find({}, {"_id": 0}).to_list(1000)
    
    avg_bb_u = np.mean([b['bb_u'] for b in balita_list]) if balita_list else 0
    avg_tb_u = np.mean([b['tb_u'] for b in balita_list]) if balita_list else 0
    avg_bb_tb = np.mean([b['bb_tb'] for b in balita_list]) if balita_list else 0
    avg_muac = np.mean([b['muac'] for b in balita_list]) if balita_list else 0
    avg_konsumsi = np.mean([b['konsumsi'] for b in balita_list]) if balita_list else 0
    
    return {
        "total": total,
        "kategoris": {
            "Gizi Baik": gizi_baik,
            "Berisiko Kurang": berisiko,
            "Gizi Kurang": kurang,
            "Gizi Buruk": buruk
        },
        "averages": {
            "bb_u": round(float(avg_bb_u), 2),
            "tb_u": round(float(avg_tb_u), 2),
            "bb_tb": round(float(avg_bb_tb), 2),
            "muac": round(float(avg_muac), 2),
            "konsumsi": round(float(avg_konsumsi), 2)
        }
    }

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()