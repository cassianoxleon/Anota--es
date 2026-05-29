from fastapi import APIRouter, HTTPException, Query
from app.models.note import Note, NoteCreate, NoteUpdate
from app.services.note_service import NoteService

router = APIRouter(prefix="/api/notes", tags=["notes"])
note_service = NoteService()


@router.get("", response_model=list[Note])
def get_notes(sort_by: str = Query("updated_at", enum=["created_at", "updated_at", "title"])):
    """Retorna todas as anotações ordenadas"""
    return note_service.get_notes_sorted(sort_by=sort_by, reverse=True)


@router.get("/search", response_model=list[Note])
def search_notes(q: str = Query(...)):
    """Busca anotações por título ou conteúdo"""
    if not q or len(q.strip()) < 1:
        return []
    return note_service.search_notes(q)


@router.get("/{note_id}", response_model=Note)
def get_note(note_id: str):
    """Obtém uma anotação específica"""
    note = note_service.get_note_by_id(note_id)
    if note is None:
        raise HTTPException(status_code=404, detail="Anotação não encontrada")
    return note


@router.post("", response_model=Note, status_code=201)
def create_note(note_create: NoteCreate):
    """Cria uma nova anotação"""
    return note_service.create_note(note_create)


@router.put("/{note_id}", response_model=Note)
def update_note(note_id: str, note_update: NoteUpdate):
    """Atualiza uma anotação existente"""
    note = note_service.update_note(note_id, note_update)
    if note is None:
        raise HTTPException(status_code=404, detail="Anotação não encontrada")
    return note


@router.delete("/{note_id}")
def delete_note(note_id: str):
    """Deleta uma anotação"""
    if not note_service.delete_note(note_id):
        raise HTTPException(status_code=404, detail="Anotação não encontrada")
    return {"message": "Anotação deletada com sucesso"}
