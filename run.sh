#!/bin/bash

# Script para executar a aplicação de Anotações

echo ""
echo "========================================"
echo "  Sistema de Anotações - FastAPI"
echo "========================================"
echo ""

# Verificar se Python está instalado
if ! command -v python3 &> /dev/null; then
    echo "❌ Python não encontrado. Por favor, instale Python 3.8+"
    exit 1
fi

# Criar ambiente virtual se não existir
if [ ! -d "venv" ]; then
    echo "📦 Criando ambiente virtual..."
    python3 -m venv venv
fi

# Ativar ambiente virtual
echo "🔧 Ativando ambiente virtual..."
source venv/bin/activate

# Instalar dependências
echo "📥 Verificando dependências..."
pip install -q -r requirements.txt

# Executar aplicação
echo ""
echo "✅ Iniciando servidor..."
echo "🌐 Acesse a aplicação em: http://localhost:8000"
echo ""
echo "Pressione Ctrl+C para parar o servidor"
echo ""

python -m app.main
