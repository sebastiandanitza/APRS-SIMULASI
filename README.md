# Adaptive Production Recovery System

Aplikasi web untuk menentukan strategi pemulihan produksi yang terganggu.

## Cara menjalankan
1. Install Node.js versi 20 LTS atau lebih baru: https://nodejs.org
2. Buka terminal di folder proyek, jalankan `npm install`
3. Jalankan `npm start`
4. Buka http://localhost:3000

Database SQLite dan data contoh dibuat otomatis. Tidak perlu MySQL/XAMPP.

## Simulasi
Buka menu "Daftar Kasus", klik **Simulasi** pada satu kasus. Lini produksi bergerak, sistem memilih strategi
tiap hari, dan tombol "Picu gangguan mesin" menguji kemampuan adaptif sistem.

## Struktur folder
- `app.js` — entry point
- `config/` — koneksi Sequelize
- `models/` — 2 tabel: ProductionLines (1) ── (N) RecoveryCases
- `classes/` — OOP: strategi pemulihan + AdaptiveEngine
- `services/` — baca/tulis file laporan (async)
- `controllers/`, `routes/` — logika request dan URL
- `views/` — EJS dengan `layout.ejs`
- `exports/` — laporan JSON hasil analisis

## Algoritma
1. Moving average: MA = rata-rata 3 output terakhir
2. Growth rate (compound): ((akhir/awal)^(1/(n-1)) - 1) x 100%
3. Regresi linear least squares: y = a + bx, prediksi pada x = n
4. Estimasi output: 0,5 x MA + 0,5 x prediksi regresi
5. Waktu pemulihan: ceil(backlog / output efektif)
6. Min-max normalization: (max - x) / (max - min)
7. Skor: 0,6 x skor waktu + 0,4 x skor biaya. Dipilih skor tertinggi yang memenuhi deadline;
   jika tidak ada, dipilih yang tercepat.

Asumsi model: lembur menaikkan output 35% (maks. 120% kapasitas lini). Bobot dan asumsi dapat diubah di `classes/`.
