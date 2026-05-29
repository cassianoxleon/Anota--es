# 📝 Sistema de Anotações - Aplicação Completa

Uma aplicação web moderna e responsiva para gerenciar anotações pessoais, desenvolvida com **Python FastAPI** no backend, **JSON** como banco de dados e **Bootstrap** no frontend.

## 🚀 Características

✅ **CRUD Completo** - Criar, ler, atualizar e deletar anotações
✅ **Busca em Tempo Real** - Filtro rápido por título ou conteúdo
✅ **Ordenação Flexível** - Por data de criação, atualização ou título
✅ **Dark Mode** - Tema escuro e claro com persistência
✅ **Design Responsivo** - Funciona perfeitamente em desktop, tablet e mobile
✅ **Persistência Automática** - Dados salvos em JSON, não são perdidos
✅ **Interface Intuitiva** - Modais Bootstrap para edição e confirmação
✅ **Timestamps Automáticos** - Rastreamento de criação e modificação

## 📋 Requisitos

- **Python 3.8+**
- **pip** (gerenciador de pacotes Python)

## 🔧 Instalação e Execução

### 1. Clonar ou baixar o projeto
```bash
cd c:\Users\aluno\Documents\Projetos\Anotações
```

### 2. Criar ambiente virtual (opcional, mas recomendado)
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Linux/Mac
python -m venv venv
source venv/bin/activate
```

### 3. Instalar dependências
```bash
pip install -r requirements.txt
```

### 4. Executar a aplicação
```bash
python -m app.main
```

Ou alternativamente:
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 5. Acessar a aplicação
Abra seu navegador e vá para:
```
http://localhost:8000
```

## 📁 Estrutura do Projeto

```
Anotações/
├── app/
│   ├── __init__.py
│   ├── main.py                    # Aplicação FastAPI principal
│   ├── models/
│   │   ├── __init__.py
│   │   └── note.py               # Modelos Pydantic (validação)
│   ├── services/
│   │   ├── __init__.py
│   │   └── note_service.py       # Lógica de persistência JSON
│   ├── routes/
│   │   ├── __init__.py
│   │   └── notes.py              # Endpoints da API REST
│   ├── static/
│   │   ├── css/
│   │   │   └── style.css         # Estilos personalizados
│   │   └── js/
│   │       └── app.js            # Lógica do frontend
│   └── templates/
│       └── index.html            # Página principal (HTML)
├── data/
│   └── notes.json               # Banco de dados (criado automaticamente)
├── requirements.txt             # Dependências Python
└── README.md                    # Este arquivo
```

## 🌐 API Endpoints

### Listar anotações
```bash
GET /api/notes?sort_by=updated_at
```

Parâmetros:
- `sort_by`: `updated_at` | `created_at` | `title` (padrão: `updated_at`)

Resposta:
```json
[
  {
    "id": "note_abc12345",
    "title": "Minha anotação",
    "content": "Conteúdo da anotação",
    "created_at": "2026-05-29T19:03:16",
    "updated_at": "2026-05-29T19:03:16"
  }
]
```

### Buscar anotações
```bash
GET /api/notes/search?q=python
```

### Obter anotação específica
```bash
GET /api/notes/{note_id}
```

### Criar nova anotação
```bash
POST /api/notes
Content-Type: application/json

{
  "title": "Nova anotação",
  "content": "Conteúdo da anotação"
}
```

### Atualizar anotação
```bash
PUT /api/notes/{note_id}
Content-Type: application/json

{
  "title": "Título atualizado",
  "content": "Conteúdo atualizado"
}
```

### Deletar anotação
```bash
DELETE /api/notes/{note_id}
```

### Health Check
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

## 💾 Armazenamento de Dados

Os dados são armazenados em um arquivo **JSON** localizado em `data/notes.json`. O arquivo é criado automaticamente na primeira execução.

**Exemplo da estrutura do JSON:**
```json
[
  {
    "id": "note_abc12345",
    "title": "Primeira anotação",
    "content": "Conteúdo da primeira anotação",
    "created_at": "2026-05-29T19:03:16.070000",
    "updated_at": "2026-05-29T19:03:16.070000"
  },
  {
    "id": "note_def67890",
    "title": "Segunda anotação",
    "content": "Conteúdo da segunda anotação",
    "created_at": "2026-05-29T19:05:00.123456",
    "updated_at": "2026-05-29T19:05:30.654321"
  }
]
```

## 🎨 Funcionalidades da Interface

### Barra de Navegação
- **Logo**: Acesso rápido para home
- **Botão Dark Mode**: Alterna entre tema claro e escuro
- **Botão Nova Anotação**: Abre modal para criar nova anotação

### Seção Principal
- **Barra de Busca**: Filtro em tempo real por título ou conteúdo
- **Seletor de Ordenação**: Organizar por data de modificação, criação ou título
- **Grid de Anotações**: Exibição em cards responsivos

### Cards de Anotação
- **Título**: Destacado no topo do card
- **Conteúdo**: Visualização prévia truncada
- **Datas**: Criação e última modificação
- **Botões**: Editar e Deletar com ícones

### Modais
- **Criar/Editar**: Formulário com validação de campo
- **Confirmação de Exclusão**: Alerta de segurança antes de deletar

## ⌨️ Atalhos de Teclado

- **Ctrl + Enter**: Salvar anotação (quando modal está aberto)

## 🌙 Tema Escuro

O tema é salvo no **localStorage** do navegador, persistindo sua preferência entre sessões.

## 📱 Responsividade

A aplicação é totalmente responsiva:
- **Desktop**: Layout em grid de 3 colunas
- **Tablet**: Layout em grid de 2 colunas
- **Mobile**: Layout em uma coluna

## 🔐 Segurança

- ✅ Validação de entrada com Pydantic
- ✅ Escape de HTML para prevenir XSS
- ✅ IDs gerados aleatoriamente
- ✅ Tratamento de erros apropriado

## 🐛 Troubleshooting

### Porta 8000 já está em uso
```bash
# Usar outra porta
uvicorn app.main:app --port 8001
```

### Arquivo de dados corrompido
Delete `data/notes.json` e reinicie a aplicação. Um novo arquivo será criado automaticamente.

### Modulo não encontrado
Certifique-se de que está no diretório correto e que as dependências estão instaladas:
```bash
pip install -r requirements.txt
```

## 📦 Dependências

- **FastAPI**: Framework web moderno em Python
- **Uvicorn**: Servidor ASGI de alto desempenho
- **Pydantic**: Validação de dados e documentação automática

## 🤝 Contribuições

Sugestões e melhorias são bem-vindas!

## 📄 Licença

Este projeto está disponível sob licença livre para uso pessoal e educacional.

## 📞 Suporte

Para problemas ou dúvidas, verifique:
1. Se Python 3.8+ está instalado
2. Se todas as dependências estão instaladas
3. Se a porta 8000 está disponível
4. Se há erros no console do navegador (F12)

---

**Desenvolvido com ❤️ usando FastAPI e Bootstrap**
