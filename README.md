# APRS-SIMULASI (Adaptive Production Recovery System)

Aplikasi web untuk menentukan dan menyimulasikan strategi pemulihan produksi yang terganggu berdasarkan estimasi waktu dan biaya.

Dibuat dengan Node.js, Express, EJS, dan Sequelize (SQLite).

## Persyaratan
- Node.js versi 20 LTS atau lebih baru (`https://nodejs.org`)

## Instalasi
```bash
git clone https://github.com/sebastiandanitza/APRS-SIMULASI.git
cd APRS-SIMULASI
npm install
```

## Menjalankan
```bash
npm start
```
Buka `http://localhost:3000` di peramban (atau klik dua kali `JALANKAN.bat` di Windows setelah mengekstrak folder).

Database SQLite dan data awal dibuat otomatis saat dijalankan pertama kali.

## Simulasi & Analisis
- Buka menu **Daftar Kasus**, pilih kasus, lalu klik **Simulasi** untuk menjalankan simulasi harian interaktif dan menguji tombol **Picu gangguan mesin**.
- **Metode & Formula:**
  1. *Moving Average*: rata-rata 3 output terakhir
  2. *Compound Growth Rate*: `((akhir / awal) ^ (1 / (n - 1)) - 1) × 100%`
  3. *Least-Squares Linear Regression*: `y = a + bx`, prediksi pada `x = n`
  4. *Estimasi Output*: `0,5 × Moving Average + 0,5 × Prediksi Regresi`
  5. *Waktu Pemulihan*: `ceil(backlog / output efektif)`
  6. *Min-Max Normalization*: `(max - x) / (max - min)`
  7. *Weighted Scoring*: `0,6 × skor waktu + 0,4 × skor biaya` (memprioritaskan skor tertinggi yang memenuhi deadline; jika tidak ada, memilih opsi tercepat).

## Struktur Folder

| Folder / File | Isi |
| --- | --- |
| `app.js` | Titik masuk aplikasi Express dan sinkronisasi database |
| `config/` | Konfigurasi koneksi Sequelize dan SQLite |
| `models/` | Model Sequelize (`ProductionLine` dan `RecoveryCase`) serta relasinya |
| `classes/` | Logika OOP strategi pemulihan (`RecoveryStrategy`, strategi turunan) dan `AdaptiveEngine` |
| `controllers/` | Penanganan alur request/response kasus dan lini produksi |
| `routes/` | Definisi rute halaman dan aksi CRUD |
| `services/` | Layanan baca/tulis/hapus laporan JSON asinkron ke folder `exports/` |
| `views/` | Template EJS (`layout.ejs`, halaman utama, lini produksi, dan kasus/simulasi) |
| `public/` | Berkas gaya CSS (`style.css`) sisi peramban |
| `exports/` | Hasil ekspor laporan analisis kasus dalam format JSON |

