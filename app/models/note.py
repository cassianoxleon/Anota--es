from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class NoteBase(BaseModel):
    """Base model para anotações"""
    title: str
    content: str


class NoteCreate(NoteBase):
    """Model para criar anotações"""
    pass


class NoteUpdate(BaseModel):
    """Model para atualizar anotações"""
    title: Optional[str] = None
    content: Optional[str] = None


class Note(NoteBase):
    """Model completo de anotações"""
    id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        json_schema_extra = {
            "example": {
                "id": "note_1234567890",
                "title": "Minha primeira anotação",
                "content": "Conteúdo da anotação",
                "created_at": "2026-05-29T19:03:16",
                "updated_at": "2026-05-29T19:03:16"
            }
        }
