# 📝 Guia Completo - Sistema de Anotações

## 🎯 Visão Geral da Aplicação

O **Sistema de Anotações** é uma aplicação web moderna, completa e funcional que permite gerenciar suas anotações pessoais com uma interface intuitiva e responsiva.

### Características Principais

- ✅ **Interface intuitiva** com tema claro/escuro
- ✅ **CRUD completo**: Criar, Ler, Atualizar, Deletar
- ✅ **Busca em tempo real** por título ou conteúdo
- ✅ **Ordenação flexível** por data ou título
- ✅ **Persistência automática** em JSON
- ✅ **Responsivo** para desktop, tablet e mobile
- ✅ **Design moderno** com Bootstrap 5

---

## 🚀 Como Executar

### Opção 1: Executar via Script (Windows)
```batch
run.bat
```

### Opção 2: Executar via Script (Linux/Mac)
```bash
bash run.sh
```

### Opção 3: Executar Manualmente
```bash
# Instalar dependências
pip install -r requirements.txt

# Executar servidor
python -m app.main

# Ou com uvicorn
uvicorn app.main:app --reload
```

Depois acesse: **http://localhost:8000**

---

## 📖 Guia de Uso

### 1️⃣ Criar uma Anotação

1. Clique no botão **"+ Nova Anotação"** na barra superior
2. Preencha o **Título**
3. Digite o **Conteúdo** da anotação
4. Clique em **"Salvar Anotação"** ou pressione **Ctrl+Enter**

```
Dica: Use quebras de linha no conteúdo para organizar melhor!
```

### 2️⃣ Visualizar Anotações

- Todas as anotações aparecem na forma de **cards** na página principal
- Cada card mostra:
  - 📌 Título em destaque
  - 📝 Prévia do conteúdo (primeiras 150 caracteres)
  - 📅 Data de criação
  - ✏️ Data da última modificação
  - 🔘 Botões de ação

### 3️⃣ Editar uma Anotação

1. Encontre a anotação desejada
2. Clique no botão **"Editar"** (ícone de lápis)
3. Modifique o título e/ou conteúdo
4. Clique em **"Salvar Anotação"**
5. A data de atualização será alterada automaticamente

### 4️⃣ Deletar uma Anotação

1. Clique no botão **"Deletar"** (ícone de lixo)
2. Uma janela de confirmação aparecerá
3. Clique em **"Deletar"** para confirmar ou **"Cancelar"** para manter

```
⚠️ Atenção: A exclusão não pode ser desfeita!
```

### 5️⃣ Buscar Anotações

1. Use a **barra de busca** na seção principal
2. Digite parte do título ou conteúdo
3. Os resultados aparecem automaticamente
4. Limpe o campo para ver todas as anotações novamente

```
Dica: A busca é insensível a maiúsculas/minúsculas
```

### 6️⃣ Ordenar Anotações

Use o seletor **"Ordenar por"** para organizar as anotações por:

- **Modificada Recentemente** (padrão) - Últimas alterações primeiro
- **Criada Recentemente** - Novas anotações primeiro
- **Por Título (A-Z)** - Ordem alfabética

### 7️⃣ Alternar Tema

Clique no ícone de **🌙 Lua** ou **☀️ Sol** na barra de navegação para alternar entre tema escuro e claro.

```
O tema selecionado é salvo no navegador!
```

---

## 🎨 Funcionalidades Visuais

### Tema Claro
- Fundo branco e limpo
- Texto escuro para melhor contraste
- Interface clara e minimalista

### Tema Escuro
- Fundo escuro (`#212529`)
- Texto claro para conforto visual
- Reduz o cansaço dos olhos em ambientes com pouca luz

### Design Responsivo

**Desktop (≥768px)**
- Grid de 3 colunas
- Barra de busca expandida

**Tablet (≥576px)**
- Grid de 2 colunas
- Controles bem espaçados

**Mobile (<576px)**
- Grid de 1 coluna
- Interface touch-friendly
- Botões maiores para toque fácil

---

## 💾 Armazenamento de Dados

### Localização
```
Anotações/
└── data/
    └── notes.json
```

### Estrutura JSON
```json
[
  {
    "id": "note_abc12345",
    "title": "Título da Anotação",
    "content": "Conteúdo da anotação",
    "created_at": "2026-05-29T19:10:42.404078",
    "updated_at": "2026-05-29T19:10:42.404078"
  }
]
```

### Características
- ✅ Arquivo criado automaticamente na primeira execução
- ✅ Salva automaticamente após cada operação
- ✅ Formato legível e editável manualmente
- ✅ IDs únicos para cada anotação
- ✅ Timestamps ISO 8601 para compatibilidade universal

---

## 🔌 API REST

### Endpoints Disponíveis

#### 1. Listar Anotações
```bash
GET /api/notes?sort_by=updated_at
```

Parâmetros:
- `sort_by`: `updated_at` (padrão) | `created_at` | `title`

Resposta (200 OK):
```json
[
  {
    "id": "note_abc12345",
    "title": "Anotação",
    "content": "Conteúdo",
    "created_at": "2026-05-29T19:10:42",
    "updated_at": "2026-05-29T19:10:42"
  }
]
```

#### 2. Buscar Anotações
```bash
GET /api/notes/search?q=termo
```

Parâmetros:
- `q`: Termo de busca (obrigatório)

#### 3. Obter Anotação por ID
```bash
GET /api/notes/{note_id}
```

#### 4. Criar Anotação
```bash
POST /api/notes
Content-Type: application/json

{
  "title": "Nova Anotação",
  "content": "Conteúdo da anotação"
}
```

Resposta (201 Created):
```json
{
  "id": "note_abc12345",
  "title": "Nova Anotação",
  "content": "Conteúdo da anotação",
  "created_at": "2026-05-29T19:10:42",
  "updated_at": "2026-05-29T19:10:42"
}
```

#### 5. Atualizar Anotação
```bash
PUT /api/notes/{note_id}
Content-Type: application/json

{
  "title": "Título Atualizado",
  "content": "Conteúdo atualizado"
}
```

#### 6. Deletar Anotação
```bash
DELETE /api/notes/{note_id}
```

Resposta (200 OK):
```json
{
  "message": "Anotação deletada com sucesso"
}
```

#### 7. Health Check
```bash
GET /health
```

Resposta:
```json
{
  "status": "ok",
  "message": "Sistema de Anotações ativo"
}
```

---

## 🛠️ Tecnologias Utilizadas

### Backend
- **FastAPI** v0.104.1 - Framework web moderno
- **Uvicorn** v0.24.0 - Servidor ASGI
- **Pydantic** v2.5.0 - Validação de dados

### Frontend
- **HTML5** - Estrutura semântica
- **Bootstrap 5** - Framework CSS
- **Bootstrap Icons** - Ícones modernos
- **JavaScript Vanilla** - Interatividade

### Banco de Dados
- **JSON** - Armazenamento em arquivo

---

## 📊 Exemplos de Uso

### Criar anotação via cURL
```bash
curl -X POST http://localhost:8000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Python","content":"Linguagem poderosa"}'
```

### Buscar anotações via cURL
```bash
curl http://localhost:8000/api/notes/search?q=python
```

### Atualizar anotação via cURL
```bash
curl -X PUT http://localhost:8000/api/notes/note_abc12345 \
  -H "Content-Type: application/json" \
  -d '{"title":"Python 3.11","content":"Versão mais recente"}'
```

### Deletar anotação via cURL
```bash
curl -X DELETE http://localhost:8000/api/notes/note_abc12345
```

---

## 🐛 Troubleshooting

### Problema: "Porta 8000 já está em uso"
```bash
# Usar outra porta
uvicorn app.main:app --port 8001
```

### Problema: "Módulo não encontrado"
```bash
# Reinstalar dependências
pip install -r requirements.txt --force-reinstall
```

### Problema: "Erro ao carregar anotações"
1. Verifique se o servidor está rodando
2. Verificar o console do navegador (F12) para erros
3. Limpar cache: Ctrl+Shift+Delete

### Problema: "Arquivo de dados corrompido"
```bash
# Delete o arquivo e crie um novo
del data\notes.json
# Reinicie a aplicação
```

---

## 📝 Dicas e Truques

### 1. Atalhos de Teclado
- **Ctrl+Enter**: Salvar anotação (modal aberto)
- **Tab**: Navegar entre campos
- **Escape**: Fechar modais

### 2. Formatação de Conteúdo
Use quebras de linha para organizar:
```
Ponto 1
Ponto 2
Ponto 3

Nova seção
- Item 1
- Item 2
```

### 3. Melhor Performance
- Delete anotações antigas que não usa mais
- Use a busca em vez de rolar a página
- Não abra muitas abas do navegador

### 4. Backup de Dados
Copie regularmente o arquivo `data/notes.json` para um local seguro:
```bash
copy data\notes.json backup\notes_backup.json
```

---

## ✨ Recursos Futuros Possíveis

- 🏷️ Tags/Categorias
- 🔐 Autenticação de usuários
- ☁️ Sincronização em nuvem
- 📱 Aplicativo mobile
- 📤 Exportar em PDF/Markdown
- 🤖 Busca por IA
- 📊 Estatísticas de uso
- 🔔 Notificações

---

## 📧 Suporte

Para problemas ou sugestões:
1. Verifique o README.md
2. Verifique o console do navegador (F12)
3. Verifique os logs do servidor

---

**Sistema de Anotações v1.0** | Desenvolvido com ❤️ usando FastAPI + Bootstrap
