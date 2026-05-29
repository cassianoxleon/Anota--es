@echo off
REM Exemplos de uso da API do Sistema de Anotações
REM Este arquivo mostra como usar a API com curl

setlocal enabledelayedexpansion

set BASE_URL=http://localhost:8000/api/notes

echo.
echo ==========================================
echo   Testes da API - Sistema de Anotacoes
echo ==========================================
echo.

REM 1. Health Check
echo 1. Health Check
echo.
curl -s http://localhost:8000/health
echo.
echo.

REM 2. Listar anotacoes
echo 2. Listar Anotacoes
echo.
curl -s "%BASE_URL%"
echo.
echo.

REM 3. Criar anotacao
echo 3. Criar Anotacao
echo.
curl -s -X POST "%BASE_URL%" ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"Exemplo\",\"content\":\"Conteudo da anotacao\"}"
echo.
echo.

echo.
echo ==========================================
echo   Para mais exemplos, veja o arquivo
echo   GUIDE.md ou execute test_api.sh
echo ==========================================
echo.

pause
