import json
import os
import uuid
from datetime import datetime
from typing import List, Optional
from app.models.note import Note, NoteCreate, NoteUpdate


class NoteService:
    """Serviço para gerenciar anotações com persistência em JSON"""

    def __init__(self, db_file: str = "data/notes.json"):
        self.db_file = db_file
        self._ensure_db_exists()

    def _ensure_db_exists(self):
        """Garante que o arquivo JSON existe"""
        os.makedirs(os.path.dirname(self.db_file), exist_ok=True)
        if not os.path.exists(self.db_file):
            self._save_to_file([])

    def _load_from_file(self) -> List[dict]:
        """Carrega todas as anotações do arquivo JSON"""
        try:
            with open(self.db_file, 'r', encoding='utf-8') as f:
                return json.load(f)
        except (json.JSONDecodeError, FileNotFoundError):
            return []

    def _save_to_file(self, notes: List[dict]):
        """Salva anotações no arquivo JSON"""
        os.makedirs(os.path.dirname(self.db_file), exist_ok=True)
        with open(self.db_file, 'w', encoding='utf-8') as f:
            json.dump(notes, f, indent=2, ensure_ascii=False)

    def get_all_notes(self) -> List[Note]:
        """Retorna todas as anotações"""
        notes_data = self._load_from_file()
        return [
            Note(
                id=note['id'],
                title=note['title'],
                content=note['content'],
                created_at=datetime.fromisoformat(note['created_at']),
                updated_at=datetime.fromisoformat(note['updated_at'])
            )
            for note in notes_data
        ]

    def get_note_by_id(self, note_id: str) -> Optional[Note]:
        """Obtém uma anotação específica pelo ID"""
        notes_data = self._load_from_file()
        for note in notes_data:
            if note['id'] == note_id:
                return Note(
                    id=note['id'],
                    title=note['title'],
                    content=note['content'],
                    created_at=datetime.fromisoformat(note['created_at']),
                    updated_at=datetime.fromisoformat(note['updated_at'])
                )
        return None

    def create_note(self, note_create: NoteCreate) -> Note:
        """Cria uma nova anotação"""
        notes_data = self._load_from_file()
        
        now = datetime.now()
        note_id = f"note_{uuid.uuid4().hex[:8]}"
        
        new_note = {
            'id': note_id,
            'title': note_create.title,
            'content': note_create.content,
            'created_at': now.isoformat(),
            'updated_at': now.isoformat()
        }
        
        notes_data.append(new_note)
        self._save_to_file(notes_data)
        
        return Note(**new_note)

    def update_note(self, note_id: str, note_update: NoteUpdate) -> Optional[Note]:
        """Atualiza uma anotação existente"""
        notes_data = self._load_from_file()
        
        for note in notes_data:
            if note['id'] == note_id:
                if note_update.title is not None:
                    note['title'] = note_update.title
                if note_update.content is not None:
                    note['content'] = note_update.content
                
                note['updated_at'] = datetime.now().isoformat()
                self._save_to_file(notes_data)
                
                return Note(
                    id=note['id'],
                    title=note['title'],
                    content=note['content'],
                    created_at=datetime.fromisoformat(note['created_at']),
                    updated_at=datetime.fromisoformat(note['updated_at'])
                )
        
        return None

    def delete_note(self, note_id: str) -> bool:
        """Deleta uma anotação"""
        notes_data = self._load_from_file()
        
        for i, note in enumerate(notes_data):
            if note['id'] == note_id:
                notes_data.pop(i)
                self._save_to_file(notes_data)
                return True
        
        return False

    def search_notes(self, query: str) -> List[Note]:
        """Busca anotações pelo título ou conteúdo"""
        query_lower = query.lower()
        all_notes = self.get_all_notes()
        
        return [
            note for note in all_notes
            if query_lower in note.title.lower() or 
               query_lower in note.content.lower()
        ]

    def get_notes_sorted(self, sort_by: str = "updated_at", reverse: bool = True) -> List[Note]:
        """Retorna anotações ordenadas"""
        all_notes = self.get_all_notes()
        
        if sort_by == "created_at":
            return sorted(all_notes, key=lambda x: x.created_at, reverse=reverse)
        elif sort_by == "title":
            return sorted(all_notes, key=lambda x: x.title, reverse=reverse)
        else:  # updated_at
            return sorted(all_notes, key=lambda x: x.updated_at, reverse=reverse)
