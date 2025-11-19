# NutriDecide  
**Sistem Pendukung Keputusan Status Gizi Balita Menggunakan Metode TOPSIS**

NutriDecide adalah aplikasi **Web-Based Decision Support System (DSS)** yang dirancang untuk membantu tenaga kesehatan, peneliti, dan kader posyandu dalam menilai **status gizi balita** secara objektif menggunakan metode **TOPSIS (Technique for Order Preference by Similarity to Ideal Solution)**.  
Aplikasi ini mengolah data antropometri dan pola konsumsi untuk menghasilkan penilaian dan pemeringkatan status gizi secara cepat, akurat, dan mudah digunakan.

**Demo Aplikasi:**  
https://nutridecide.preview.emergentagent.com/

---

## 1. Fitur Utama

### • Input Data Antropometri
Pengguna dapat memasukkan variabel penting untuk penentuan status gizi balita, seperti:
- Umur (bulan)  
- Jenis Kelamin  
- Berat Badan per Umur (BB/U)  
- Tinggi Badan per Umur (TB/U)  
- Berat Badan per Tinggi Badan (BB/TB)  
- Lingkar Lengan Atas (MUAC)  
- Frekuensi Konsumsi Makanan (kali/hari)

### • Perhitungan SPK Menggunakan Metode TOPSIS
Meliputi:
- Normalisasi matriks keputusan  
- Pembobotan kriteria  
- Penentuan solusi ideal positif dan negatif  
- Perhitungan nilai kedekatan relatif  
- Pemeringkatan status gizi  

### • Bobot Kriteria Fleksibel
- Bobot manual berbasis expert judgement  
- Bobot otomatis menggunakan **Entropy Weighting**  

### • Manajemen Data
- Penyimpanan data balita  
- Tabel data dengan pencarian & filter  
- Import/Export dataset (CSV/Excel)  

### • Antarmuka Modern dan Mudah Digunakan
Cocok digunakan oleh:
- Tenaga gizi  
- Peneliti  
- Mahasiswa  
- Kader posyandu  

---

## 2. Kriteria Penilaian

| Kriteria | Deskripsi | Jenis | Bobot Contoh |
|---------|-----------|--------|---------------|
| BB/U | Berat Badan per Umur | Benefit | 0.20 |
| TB/U | Tinggi Badan per Umur | Benefit | 0.20 |
| BB/TB | Berat per Tinggi | Benefit | 0.25 |
| MUAC | Lingkar Lengan Atas | Benefit | 0.25 |
| Frekuensi Konsumsi | Pola Makan Harian | Benefit | 0.10 |

Semua kriteria bersifat **benefit** untuk mempermudah interpretasi dan konsistensi metode.

---

## 3. Arsitektur Sistem

Teknologi yang digunakan meliputi:
- HTML / CSS / JavaScript  
- Frontend Framework (opsional): React, Vue, atau Svelte  
- Backend: Node.js, Python, atau Emergent App Engine  
- Database: JSON, Supabase, atau Firebase  
- Algoritma inti: **TOPSIS + Entropy Weighting**

---

## 4. Instalasi

Clone repository:

```bash
git clone https://github.com/username/NutriDecide.git
cd NutriDecide
