@echo off
title Adaptive Production Recovery System
cd /d "%~dp0"
if not exist app.js (echo Kamu menjalankan file ini dari dalam zip. Tutup, klik kanan zip, pilih Extract All, lalu buka lagi. & pause & exit /b)
where node >nul 2>nul
if errorlevel 1 (echo Node.js belum terinstall. Install dulu dari https://nodejs.org lalu klik file ini lagi. & start https://nodejs.org & pause & exit /b)
if not exist node_modules (
  echo Pertama kali: menyiapkan aplikasi, tunggu 2-5 menit. Butuh internet.
  call npm install
  if errorlevel 1 (echo GAGAL. Foto layar ini dan kirim ke Claude. & pause & exit /b)
)
echo.
echo Aplikasi jalan. Browser akan terbuka. JANGAN tutup jendela ini.
start "" cmd /c "timeout /t 4 >nul & start http://localhost:3000"
call npm start
echo.
echo Aplikasi berhenti. Kalau ada tulisan error di atas, foto dan kirim ke Claude.
pause
