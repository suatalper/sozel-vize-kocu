@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js bulunamadi. Once Node.js 22 veya 24 LTS kur.
  pause
  exit /b 1
)
if not exist "node_modules\next\package.json" (
  call npm ci
  if errorlevel 1 (
    echo Kurulum tamamlanamadi. Internet baglantini kontrol et.
    pause
    exit /b 1
  )
)
echo Uygulama aciliyor: http://127.0.0.1:3000
call npm run dev
pause
