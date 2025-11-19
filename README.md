# NutriDecide

**Sistem Pendukung Keputusan (Decision Support System) untuk Menilai Status Gizi Balita menggunakan Metode TOPSIS**

NutriDecide adalah aplikasi web yang membantu tenaga kesehatan, peneliti, mahasiswa, dan kader posyandu untuk menilai dan memeringkat status gizi balita secara cepat dan konsisten. Aplikasi mengolah data antropometri dan pola konsumsi menggunakan algoritme TOPSIS dengan opsi bobot kriteria manual atau otomatis (Entropy Weighting).

Demo aplikasi:  
https://nutridecide.preview.emergentagent.com/

---

## Fitur Utama

- Input data antropometri dan pola konsumsi:
  - Umur (bulan)
  - Jenis kelamin
  - Berat Badan / Umur (BB/U)
  - Tinggi Badan / Umur (TB/U)
  - Berat Badan / Tinggi Badan (BB/TB)
  - Lingkar Lengan Atas (MUAC)
  - Frekuensi konsumsi makanan (kali/hari)
- Perhitungan SPK dengan TOPSIS:
  - Normalisasi matriks keputusan
  - Pembobotan kriteria (manual / Entropy Weighting)
  - Solusi ideal positif/negatif
  - Nilai kedekatan relatif & pemeringkatan
- Manajemen data:
  - Tabel data dengan pencarian dan filter
  - Import / Export dataset (CSV / Excel)
- Antarmuka modern dan ramah pengguna

---

## Kriteria Penilaian (contoh)
| Kriteria | Deskripsi | Jenis | Bobot Contoh |
|---------:|-----------|:-----:|-------------:|
| BB/U | Berat Badan per Umur | Benefit | 0.20 |
| TB/U | Tinggi Badan per Umur | Benefit | 0.20 |
| BB/TB | Berat per Tinggi | Benefit | 0.25 |
| MUAC | Lingkar Lengan Atas | Benefit | 0.25 |
| Frekuensi Konsumsi | Pola Makan Harian | Benefit | 0.10 |

Semua kriteria bersifat "benefit" pada contoh ini untuk mempermudah interpretasi. Bobot dapat disesuaikan.

---

## Teknologi (ringkasan)
- Frontend: HTML / CSS / JavaScript (Create React App ada di folder `frontend`)
- Algoritma inti: TOPSIS + Entropy Weighting
- Penyimpanan: JSON / Supabase / Firebase (opsional)
- Backend: (opsional) Node.js / Python / layanan platform

---

## Instalasi dan Menjalankan (Langkah demi langkah)

Prasyarat:
- Git
- Node.js (LTS disarankan, mis. >= 14) dan npm atau yarn
- (Opsional) Python jika Anda menggunakan skrip Python di repo

1. Clone repository
```bash
git clone https://github.com/CtoXplt/Penilaian-Status-Gizi-Balita.git
cd Penilaian-Status-Gizi-Balita
```

2. Menjalankan Frontend (Create React App)
```bash
cd frontend
# install dependencies
npm install
# jalankan development server
npm start
```
- Buka http://localhost:3000
- Untuk membuat build produksi:
```bash
npm run build
```

3. (Opsional) Menjalankan Backend sendiri
Jika repo tidak menyediakan backend, Anda bisa menghubungkan frontend ke API backend pilihan (Express, Flask, FastAPI, Supabase, Firebase, dsb). Contoh sederhana (Node/Express) — hanya contoh struktur dan variabel lingkungan:

- Struktur (contoh):
  - backend/
    - package.json
    - server.js
    - .env

- Contoh perintah:
```bash
cd backend
npm install
# atur .env sesuai kebutuhan, mis:
# PORT=5000
# DATABASE_URL=<connection-string>
node server.js
```

4. Menghubungkan Frontend ke Backend / Service
- Jika frontend membaca data via API, atur base URL API di file environment frontend:
  - buat file `.env` di folder `frontend` atau sesuaikan `REACT_APP_API_URL`
  - contoh `.env`:
    REACT_APP_API_URL=http://localhost:5000/api

5. Import / Export Data
- Di antarmuka aplikasi tersedia fitur import CSV/Excel untuk memasukkan dataset balita.
- Gunakan fitur export untuk menyimpan hasil penilaian dalam format CSV/Excel.

6. Deploy
- Frontend build (`frontend/build`) dapat dideploy ke Netlify, Vercel, Surge, atau server statis lain.
- Jika ada backend, deploy backend ke Heroku, Render, Railway, atau layanan cloud pilihan Anda dan update `REACT_APP_API_URL`.

---

## Cara Penggunaan Singkat

1. Buka aplikasi (localhost atau demo).
2. Masukkan data balita (manual atau import CSV).
3. Pilih metode pembobotan: manual (isi bobot) atau otomatis (Entropy).
4. Jalankan perhitungan TOPSIS.
5. Lihat hasil peringkat, rekomendasi, dan ekspor hasil bila perlu.

---

## Kontribusi
Kontribusi sangat disambut:
- Fork repo, buat branch fitur/bugfix, lalu ajukan Pull Request.
- Sertakan deskripsi perubahan dan cara menguji fitur.

---

## Troubleshooting (Masalah Umum)
- "npm start" error: pastikan Node.js dan npm versi terbaru; hapus `node_modules` lalu `npm install`.
- API tidak terhubung: periksa `REACT_APP_API_URL` dan CORS di backend.
- Import CSV gagal: pastikan format kolom sesuai dengan header yang dibutuhkan (Umur, Jenis Kelamin, BB, TB, MUAC, Frekuensi).

---

## Lisensi & Kontak
- Lisensi: (tambahkan lisensi proyek, mis. MIT)  
- Kontak/Author: CtoXplt

---

Terima kasih telah menggunakan NutriDecide — semoga membantu dalam penilaian dan upaya perbaikan gizi balita. Jika Anda ingin saya juga membuat file .env.example, atau menambahkan panduan deploy ke Netlify / Vercel / Docker, beri tahu saja.