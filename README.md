NutriDecide — Sistem Pendukung Keputusan Penilaian Status Gizi Balita

Website: https://nutridecide.preview.emergentagent.com/

NutriDecide adalah Sistem Pendukung Keputusan (SPK) berbasis web yang dirancang untuk membantu petugas kesehatan, puskesmas, dan peneliti dalam melakukan penilaian status gizi balita secara cepat, objektif, dan akurat. Sistem ini mengimplementasikan metode Entropi untuk penentuan bobot objektif serta metode TOPSIS untuk menentukan ranking dan kategori status gizi.

Aplikasi ini mendukung input data manual maupun unggah Excel, dilengkapi dashboard visual, autentikasi pengguna, dan fitur ekspor data.

✨ Fitur Utama
1. Penilaian Status Gizi Berbasis Entropi–TOPSIS

Bobot dihitung otomatis menggunakan Metode Entropi.

Ranking dan nilai preferensi dihitung menggunakan TOPSIS.

Kategori status gizi otomatis:

Gizi Baik

Berisiko Kurang

Gizi Kurang

Gizi Buruk

2. Input Data Fleksibel

Input manual melalui form.

Upload Excel (.xlsx) untuk input massal.

Template Excel siap unduh.

3. Dashboard Interaktif

Jumlah balita terdaftar.

Grafik distribusi status gizi.

Grafik rata-rata indikator antropometri.

4. Manajemen Data Lengkap

Lihat, edit, hapus data balita.

Pencarian dan filter otomatis.

Export data ke CSV.

5. Autentikasi & Role

Login aman.

Role:

Admin

Petugas

Manajemen akun pengguna.

🔗 Demo Aplikasi

Akses aplikasi versi terbaru melalui link berikut:

👉 https://nutridecide.preview.emergentagent.com/

📊 Kriteria Penilaian

Sistem menggunakan 5 indikator antropometri yang semuanya dikategorikan sebagai Benefit, yaitu:

Indikator	Tipe	Penjelasan
BB/U	Benefit	Semakin besar berat badan terhadap umur, semakin baik
TB/U	Benefit	Semakin tinggi anak untuk usianya, semakin baik
BB/TB	Benefit	Berat badan proporsional terhadap tinggi
MUAC	Benefit	Lingkar lengan atas lebih besar = lebih sehat
Konsumsi Makanan	Benefit	Semakin sering makan, status gizi lebih baik
🧮 Alur Perhitungan
1. Metode Entropi (Penentuan Bobot)

Normalisasi matriks keputusan

Perhitungan entropi tiap kriteria

Derajat dispersi

Bobot objektif

2. Metode TOPSIS

Normalisasi matriks

Matriks berbobot

Solusi ideal (A⁺) dan anti-ideal (A⁻)

Jarak D⁺ dan D⁻

Nilai preferensi (V)

Kategori status gizi

📂 Struktur Data Balita

Kolom yang digunakan:

nama

umur_bulan

jenis_kelamin

bb_u

tb_u

bb_tb

muac

konsumsi

📥 Upload Excel

Format Excel yang didukung:

| nama | umur_bulan | jenis_kelamin | bb_u | tb_u | bb_tb | muac | konsumsi |

File dapat diunggah melalui halaman:
Input Data Balita → Upload Excel

🚀 Teknologi yang Digunakan

React + Tailwind CSS

Node.js / Express (opsional)

XLSX Parser

Chart.js atau Recharts

JSON REST API

💡 Tujuan Pengembangan

NutriDecide dikembangkan untuk:

Mendukung program pencegahan stunting

Menyediakan pengambilan keputusan cepat & objektif

Mendukung penelitian dan publikasi ilmiah

Meningkatkan akurasi penilaian status gizi

📞 Kontak & Dukungan

Jika ingin menambahkan fitur baru atau modifikasi sistem, silakan beritahu saya.
Saya dapat membuat:

Dokumentasi skripsi

Flowchart & ERD

Implementasi backend TOPSIS

UI/UX tambahan
