@echo off
chcp 65001 >nul
title Entrainement Maths 1ere (serveur)
cd /d "%~dp0"
rem Recupere les ajouts faits depuis le telephone (site en ligne sur GitHub)
if exist ".git\" (
  where git >nul 2>nul && (
    echo Recherche de mises a jour sur GitHub...
    git pull --ff-only --quiet || echo Pas de mise a jour possible : on garde la version du PC.
  )
)
start "" http://localhost:8770
node server.js
pause
