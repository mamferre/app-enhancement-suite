@echo off
rem Start the Home Network Hub (Windows). Needs Python 3.8+ from python.org.
cd /d "%~dp0"
where py >nul 2>nul && (py -3 hub\hub.py %*) || (python hub\hub.py %*)
pause
