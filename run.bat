@echo off
REM Script para executar a aplicação de Anotações

echo.
echo ========================================
echo   Sistema de Anotações - FastAPI
echo ========================================
echo.

REM Verificar se Python está instalado
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python não encontrado. Por favor, instale Python 3.8+
    pause
    exit /b 1
)

REM Verificar dependências
echo 📦 Verificando dependências...
pip show fastapi >nul 2>&1
if %errorlevel% neq 0 (
    echo 📥 Instalando dependências...
    pip install -r requirements.txt
)

REM Executar aplicação
echo.
echo ✅ Iniciando servidor...
echo 🌐 Acesse a aplicação em: http://localhost:8000
echo.
echo Pressione Ctrl+C para parar o servidor
echo.

python -m app.main

pause
