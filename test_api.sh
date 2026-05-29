#!/bin/bash
# Exemplos de uso da API do Sistema de Anotações
# Execute este script para testar os endpoints

BASE_URL="http://localhost:8000/api/notes"

echo "=========================================="
echo "  Testes da API - Sistema de Anotações"
echo "=========================================="
echo ""

# 1. Health Check
echo "1. ✓ Health Check"
echo "GET /health"
curl -s http://localhost:8000/health | jq .
echo ""
echo ""

# 2. Listar anotações vazias
echo "2. ✓ Listar Anotações"
echo "GET $BASE_URL"
curl -s "$BASE_URL" | jq .
echo ""
echo ""

# 3. Criar primeira anotação
echo "3. ✓ Criar Anotação 1"
echo "POST $BASE_URL"
RESPONSE1=$(curl -s -X POST "$BASE_URL" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Aprender FastAPI",
    "content": "FastAPI é um framework moderno para criar APIs REST com Python.\nÉ muito rápido e fácil de usar."
  }')
echo "$RESPONSE1" | jq .
NOTE_ID_1=$(echo "$RESPONSE1" | jq -r '.id')
echo ""
echo ""

# 4. Criar segunda anotação
echo "4. ✓ Criar Anotação 2"
echo "POST $BASE_URL"
RESPONSE2=$(curl -s -X POST "$BASE_URL" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Bootstrap para Web",
    "content": "Bootstrap é um framework CSS que facilita a criação de interfaces responsivas.\nPerfect para desenvolvimento rápido."
  }')
echo "$RESPONSE2" | jq .
NOTE_ID_2=$(echo "$RESPONSE2" | jq -r '.id')
echo ""
echo ""

# 5. Criar terceira anotação
echo "5. ✓ Criar Anotação 3"
echo "POST $BASE_URL"
RESPONSE3=$(curl -s -X POST "$BASE_URL" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "JSON para dados",
    "content": "JSON é um formato leve para armazenamento de dados.\nÉ fácil de ler e escrever tanto para humanos quanto para máquinas."
  }')
echo "$RESPONSE3" | jq .
NOTE_ID_3=$(echo "$RESPONSE3" | jq -r '.id')
echo ""
echo ""

# 6. Listar todas as anotações
echo "6. ✓ Listar Todas as Anotações"
echo "GET $BASE_URL"
curl -s "$BASE_URL" | jq .
echo ""
echo ""

# 7. Listar ordenadas por título
echo "7. ✓ Listar Ordenadas por Título"
echo "GET $BASE_URL?sort_by=title"
curl -s "$BASE_URL?sort_by=title" | jq '.[] | {title, id}'
echo ""
echo ""

# 8. Buscar anotações
echo "8. ✓ Buscar Anotações (q=FastAPI)"
echo "GET $BASE_URL/search?q=FastAPI"
curl -s "$BASE_URL/search?q=FastAPI" | jq '.[] | {title, content}'
echo ""
echo ""

# 9. Obter anotação específica
echo "9. ✓ Obter Anotação Específica"
echo "GET $BASE_URL/$NOTE_ID_1"
curl -s "$BASE_URL/$NOTE_ID_1" | jq .
echo ""
echo ""

# 10. Atualizar anotação
echo "10. ✓ Atualizar Anotação"
echo "PUT $BASE_URL/$NOTE_ID_1"
curl -s -X PUT "$BASE_URL/$NOTE_ID_1" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Aprender FastAPI e Uvicorn",
    "content": "FastAPI é um framework moderno.\nUvicorn é um servidor ASGI rápido."
  }' | jq .
echo ""
echo ""

# 11. Buscar após atualização
echo "11. ✓ Buscar Após Atualização (q=Uvicorn)"
echo "GET $BASE_URL/search?q=Uvicorn"
curl -s "$BASE_URL/search?q=Uvicorn" | jq '.[] | {title, id}'
echo ""
echo ""

# 12. Deletar anotação
echo "12. ✓ Deletar Anotação"
echo "DELETE $BASE_URL/$NOTE_ID_3"
curl -s -X DELETE "$BASE_URL/$NOTE_ID_3" | jq .
echo ""
echo ""

# 13. Listar após deleção
echo "13. ✓ Listar Após Deleção"
echo "GET $BASE_URL"
curl -s "$BASE_URL" | jq '.[] | {title, id}'
echo ""
echo ""

echo "=========================================="
echo "  ✅ Testes concluídos!"
echo "=========================================="
