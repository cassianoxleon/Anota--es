from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os

from app.routes import notes

app = FastAPI(
    title="Sistema de Anotações",
    description="Uma aplicação completa de anotações com FastAPI e Bootstrap",
    version="1.0.0"
)

# Incluir rotas da API
app.include_router(notes.router)

# Montar arquivos estáticos
static_dir = os.path.join(os.path.dirname(__file__), "static")
app.mount("/static", StaticFiles(directory=static_dir), name="static")


@app.get("/", include_in_schema=False)
async def index():
    """Retorna a página principal"""
    templates_dir = os.path.join(os.path.dirname(__file__), "templates")
    return FileResponse(os.path.join(templates_dir, "index.html"))


@app.get("/health")
async def health():
    """Verifica a saúde da aplicação"""
    return {"status": "ok", "message": "Sistema de Anotações ativo"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
