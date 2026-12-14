@echo off
setlocal
chcp 65001 >nul
title KerinciLang
cd /d "%~dp0"

set "PY="
py -3 -c "import sys;raise SystemExit(0 if sys.version_info>=(3,9) else 1)" >nul 2>nul
if not errorlevel 1 set "PY=py -3"
if not defined PY (
  python -c "import sys;raise SystemExit(0 if sys.version_info>=(3,9) else 1)" >nul 2>nul
  if not errorlevel 1 set "PY=python"
)
if not defined PY (
  python3 -c "import sys;raise SystemExit(0 if sys.version_info>=(3,9) else 1)" >nul 2>nul
  if not errorlevel 1 set "PY=python3"
)
if not defined PY (
  echo.
  echo Python 3.9 atau lebih baru belum terpasang.
  echo.
  echo Unduh dari https://www.python.org/downloads/
  echo Saat memasang, centang "Add python.exe to PATH".
  echo.
  start "" "https://www.python.org/downloads/"
  pause
  exit /b 1
)

rem Double-click (no arguments): open the window without leaving a console open.
if "%~1"=="" (
  if "%PY%"=="py -3" (
    pyw -3 -c "import tkinter" >nul 2>nul
    if not errorlevel 1 (
      start "" pyw -3 "%~dp0launcher.py"
      exit /b 0
    )
  ) else (
    where pythonw >nul 2>nul
    if not errorlevel 1 (
      %PY% -c "import tkinter" >nul 2>nul
      if not errorlevel 1 (
        start "" pythonw "%~dp0launcher.py"
        exit /b 0
      )
    )
  )
)

%PY% launcher.py %*
if errorlevel 1 pause
endlocal
