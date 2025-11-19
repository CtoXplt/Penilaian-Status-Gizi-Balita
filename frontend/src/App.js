import { useEffect, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";
import LandingPage from "@/pages/LandingPage";
import Dashboard from "@/pages/Dashboard";
import InputData from "@/pages/InputData";
import Perhitungan from "@/pages/Perhitungan";
import ManajemenData from "@/pages/ManajemenData";
import Settings from "@/pages/Settings";
import { Toaster } from "@/components/ui/sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

axios.defaults.withCredentials = true;

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fragment = window.location.hash;
    const params = new URLSearchParams(fragment.substring(1));
    const sessionId = params.get("session_id");

    if (sessionId) {
      handleSessionAuth(sessionId);
    } else {
      checkExistingSession();
    }
  }, []);

  const handleSessionAuth = async (sessionId) => {
    try {
      await axios.post(`${API}/auth/session`, {}, {
        headers: { "X-Session-ID": sessionId }
      });
      
      window.location.hash = "";
      window.history.replaceState({}, document.title, window.location.pathname);
      
      await checkExistingSession();
    } catch (error) {
      console.error("Auth error:", error);
      setLoading(false);
    }
  };

  const checkExistingSession = async () => {
    try {
      const response = await axios.get(`${API}/auth/me`);
      setUser(response.data);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-emerald-500 mx-auto mb-4"></div>
          <p className="text-lg text-emerald-700">Memuat...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <Toaster position="top-right" />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={user ? <Navigate to="/dashboard" /> : <LandingPage />} />
          <Route path="/dashboard" element={user ? <Dashboard user={user} setUser={setUser} /> : <Navigate to="/" />} />
          <Route path="/input" element={user ? <InputData user={user} setUser={setUser} /> : <Navigate to="/" />} />
          <Route path="/perhitungan" element={user ? <Perhitungan user={user} setUser={setUser} /> : <Navigate to="/" />} />
          <Route path="/manajemen" element={user ? <ManajemenData user={user} setUser={setUser} /> : <Navigate to="/" />} />
          <Route path="/settings" element={user ? <Settings user={user} setUser={setUser} /> : <Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;