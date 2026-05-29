# 🎯 INÍCIO RÁPIDO - Sistema de Anotações

## ⚡ 3 Passos para Começar

### 1️⃣ Instalar Dependências

**Windows:**
```cmd
run.bat
```

**Linux/Mac:**
```bash
bash run.sh
```

Ou manualmente:
```bash
pip install -r requirements.txt
```

### 2️⃣ Iniciar o Servidor

**Opção 1 (Windows):**
```cmd
run.bat
```

**Opção 2 (Linux/Mac):**
```bash
python -m app.main
```

**Opção 3 (Qualquer SO):**
```bash
uvicorn app.main:app --reload
```

Você verá:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### 3️⃣ Acessar a Aplicação

Abra seu navegador e vá para:
```
http://localhost:8000
```

---

## ✨ Funcionalidades

| Funcionalidade | Status |
|---|---|
| ✅ Criar anotações | Funcionando |
| ✅ Editar anotações | Funcionando |
| ✅ Deletar anotações | Funcionando |
| ✅ Listar anotações | Funcionando |
| ✅ Buscar em tempo real | Funcionando |
| ✅ Ordenação por data/título | Funcionando |
| ✅ Tema claro/escuro | Funcionando |
| ✅ Persistência em JSON | Funcionando |
| ✅ Interface responsiva | Funcionando |
| ✅ Validação de dados | Funcionando |

---

## 🎨 Interface

### Tema Claro
- Fundo branco e limpo
- Ótimo para usar durante o dia

### Tema Escuro
- Fundo escuro
- Ótimo para usar à noite

**Botão para alternar:** 🌙 / ☀️ no topo da página

---

## 🔍 Operações Básicas

### Criar Anotação
1. Clique em **"+ Nova Anotação"**
2. Preencha o **Título** e **Conteúdo**
3. Clique em **"Salvar Anotação"** (ou pressione Ctrl+Enter)

### Buscar Anotação
1. Use a **barra de busca** no topo
2. Digite parte do título ou conteúdo
3. Veja os resultados em tempo real

### Ordenar Anotações
1. Use o dropdown **"Ordenar por"**
2. Escolha: Data Modificada | Data Criada | Título

### Editar Anotação
1. Clique em **"Editar"** no card da anotação
2. Modifique o título ou conteúdo
3. Clique em **"Salvar Anotação"**

### Deletar Anotação
1. Clique em **"Deletar"** no card
2. Confirme a deleção
3. Anotação removida ✅

---

## 🐛 Problemas Comuns

### "Porta 8000 já está em uso"
```bash
uvicorn app.main:app --port 8001
```

### "Módulo não encontrado"
```bash
pip install -r requirements.txt
```

### "Erro ao conectar"
- Verifique se o servidor está rodando
- Tente acessar http://localhost:8000
- Verifique o console do navegador (F12)

---

## 📱 Responsividade

✅ **Desktop** - Layout perfeito em telas largas
✅ **Tablet** - Interface adaptada para tablets
✅ **Mobile** - Totalmente funcional em celulares

---

## 🔒 Segurança

✅ Validação de entrada
✅ Escape de HTML (previne XSS)
✅ IDs aleatórios
✅ Mensagens de erro seguras

---

## 📦 Arquivos Importantes

| Arquivo | Função |
|---|---|
| `app/main.py` | Aplicação principal |
| `app/models/note.py` | Modelos de dados |
| `app/services/note_service.py` | Lógica de negócios |
| `app/routes/notes.py` | Endpoints da API |
| `app/templates/index.html` | Página web |
| `app/static/css/style.css` | Estilos |
| `app/static/js/app.js` | Lógica frontend |
| `data/notes.json` | Banco de dados |

---

## 📚 Documentação Completa

- **README.md** - Visão geral do projeto
- **GUIDE.md** - Guia detalhado de uso
- **TECHNICAL.md** - Documentação técnica

---

## 💡 Dicas

1. **Backup de Dados**
   ```bash
   copy data\notes.json backup\notes_backup.json
   ```

2. **Atalho de Teclado**
   - Ctrl+Enter = Salvar anotação

3. **Tema Persistente**
   - Seu tema preferido é salvo no navegador

4. **Busca Inteligente**
   - A busca funciona em título E conteúdo

---

## 🚀 Próximas Etapas

Após dominar o uso básico, você pode:
- Adicionar categorias/tags
- Exportar em PDF
- Sincronizar na nuvem
- Criar app mobile

---

## ⚙️ Tecnologias

```
Backend:  FastAPI + Python
Frontend: HTML + Bootstrap + JavaScript
Database: JSON
Server:   Uvicorn
```

---

## 📞 Suporte

Qualquer dúvida?
1. Verifique a documentação
2. Verifique o console (F12)
3. Verifique os logs do servidor

---

**Bom uso! 🎉**

Desenvolvido com ❤️ usando FastAPI e Bootstrap
