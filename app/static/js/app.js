// Variáveis globais
let allNotes = [];
let currentNoteId = null;
let deleteModal = null;
let noteModal = null;

// Constantes
const API_BASE = '/api/notes';
const DARK_MODE_KEY = 'darkMode';
const DEBOUNCE_DELAY = 300;
let searchTimeout;

// Inicializar aplicação
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Inicializar modais
    noteModal = new bootstrap.Modal(document.getElementById('noteModal'));
    deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));

    // Carregar tema salvo
    loadTheme();

    // Event listeners
    document.getElementById('darkModeBtn').addEventListener('click', toggleDarkMode);
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    document.getElementById('sortSelect').addEventListener('change', loadNotes);

    // Carregar anotações iniciais
    loadNotes();
}

// ==================== FUNÇÕES DE TEMA ====================

function toggleDarkMode() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-bs-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    html.setAttribute('data-bs-theme', newTheme);
    document.body.setAttribute('data-bs-theme', newTheme);
    localStorage.setItem(DARK_MODE_KEY, newTheme);

    updateDarkModeButton();
}

function loadTheme() {
    const savedTheme = localStorage.getItem(DARK_MODE_KEY) || 'light';
    document.documentElement.setAttribute('data-bs-theme', savedTheme);
    document.body.setAttribute('data-bs-theme', savedTheme);
    updateDarkModeButton();
}

function updateDarkModeButton() {
    const btn = document.getElementById('darkModeBtn');
    const isDark = document.documentElement.getAttribute('data-bs-theme') === 'dark';
    btn.innerHTML = isDark ?
        '<i class="bi bi-sun-fill"></i>' :
        '<i class="bi bi-moon-stars"></i>';
    btn.title = isDark ? 'Ativar modo claro' : 'Ativar modo escuro';
}

// ==================== FUNÇÕES DE ANOTAÇÕES ====================

async function loadNotes() {
    try {
        const sortBy = document.getElementById('sortSelect').value;
        const response = await fetch(`${API_BASE}?sort_by=${sortBy}`);

        if (!response.ok) throw new Error('Erro ao carregar anotações');

        allNotes = await response.json();
        renderNotes(allNotes);
    } catch (error) {
        console.error('Erro:', error);
        showAlert('Erro ao carregar anotações', 'danger');
    }
}

function renderNotes(notes) {
    const container = document.getElementById('notesContainer');

    if (notes.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem;">
                <i class="bi bi-inbox empty-state-icon"></i>
                <p class="empty-state-text">Nenhuma anotação encontrada. Crie uma nova!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = notes.map(note => createNoteCard(note)).join('');

    // Adicionar event listeners aos botões
    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', () => {
            const noteId = btn.dataset.noteId;
            editNote(noteId);
        });
    });

    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', () => {
            const noteId = btn.dataset.noteId;
            const noteTitle = btn.dataset.noteTitle;
            prepareDelete(noteId, noteTitle);
        });
    });
}

function createNoteCard(note) {
    const createdDate = formatDate(new Date(note.created_at));
    const updatedDate = formatDate(new Date(note.updated_at));
    const truncatedContent = truncateText(note.content, 150);

    return `
        <div class="note-card">
            <div class="note-card-header">
                <h5 class="note-card-title">${escapeHtml(note.title)}</h5>
            </div>
            <div class="note-card-body">
                <p class="note-card-content">${escapeHtml(truncatedContent)}</p>
            </div>
            <div class="note-card-footer">
                <div class="note-meta">
                    <span><i class="bi bi-calendar-event"></i> ${createdDate}</span>
                    <span title="Última modificação"><i class="bi bi-pencil"></i> ${updatedDate}</span>
                </div>
                <div class="note-actions">
                    <button class="btn btn-sm btn-info btn-edit" data-note-id="${note.id}" title="Editar">
                        <i class="bi bi-pencil-square"></i> Editar
                    </button>
                    <button class="btn btn-sm btn-danger btn-delete" 
                            data-note-id="${note.id}" 
                            data-note-title="${escapeHtml(note.title)}" 
                            title="Deletar">
                        <i class="bi bi-trash"></i> Deletar
                    </button>
                </div>
            </div>
        </div>
    `;
}

// ==================== FUNÇÕES DE BUSCA ====================

function handleSearch(e) {
    const query = e.target.value.trim();

    clearTimeout(searchTimeout);

    if (!query) {
        loadNotes();
        return;
    }

    searchTimeout = setTimeout(() => {
        searchNotes(query);
    }, DEBOUNCE_DELAY);
}

async function searchNotes(query) {
    try {
        const response = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}`);

        if (!response.ok) throw new Error('Erro na busca');

        const results = await response.json();
        renderNotes(results);
    } catch (error) {
        console.error('Erro:', error);
        showAlert('Erro ao buscar anotações', 'danger');
    }
}

// ==================== FUNÇÕES DE MODAL ====================

function openNewNoteModal() {
    currentNoteId = null;
    document.getElementById('noteForm').reset();
    document.getElementById('modalTitle').innerHTML = '<i class="bi bi-file-earmark-plus"></i> Nova Anotação';
    document.getElementById('noteMetaInfo').innerHTML = '';
    noteModal.show();
}

function editNote(noteId) {
    const note = allNotes.find(n => n.id === noteId);
    if (!note) return;

    currentNoteId = noteId;
    document.getElementById('noteTitle').value = note.title;
    document.getElementById('noteContent').value = note.content;

    const createdDate = formatDate(new Date(note.created_at));
    const updatedDate = formatDate(new Date(note.updated_at));

    document.getElementById('modalTitle').innerHTML = '<i class="bi bi-pencil-square"></i> Editar Anotação';
    document.getElementById('noteMetaInfo').innerHTML = `
        <div class="mt-3 pt-3 border-top">
            <small>
                <strong>Criada:</strong> ${createdDate}<br>
                <strong>Modificada:</strong> ${updatedDate}
            </small>
        </div>
    `;

    noteModal.show();
}

async function saveNote() {
    const title = document.getElementById('noteTitle').value.trim();
    const content = document.getElementById('noteContent').value.trim();

    if (!title || !content) {
        showAlert('Título e conteúdo são obrigatórios', 'warning');
        return;
    }

    try {
        let response;
        const data = { title, content };

        if (currentNoteId) {
            // Atualizar anotação existente
            response = await fetch(`${API_BASE}/${currentNoteId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
        } else {
            // Criar nova anotação
            response = await fetch(API_BASE, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
        }

        if (!response.ok) throw new Error('Erro ao salvar anotação');

        const message = currentNoteId ? 'Anotação atualizada com sucesso!' : 'Anotação criada com sucesso!';
        showAlert(message, 'success');

        noteModal.hide();
        loadNotes();
    } catch (error) {
        console.error('Erro:', error);
        showAlert('Erro ao salvar anotação', 'danger');
    }
}

// ==================== FUNÇÕES DE EXCLUSÃO ====================

function prepareDelete(noteId, noteTitle) {
    currentNoteId = noteId;
    document.getElementById('deleteNoteName').textContent = noteTitle;
    deleteModal.show();
}

async function confirmDelete() {
    if (!currentNoteId) return;

    try {
        const response = await fetch(`${API_BASE}/${currentNoteId}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('Erro ao deletar anotação');

        showAlert('Anotação deletada com sucesso!', 'success');
        deleteModal.hide();
        loadNotes();
    } catch (error) {
        console.error('Erro:', error);
        showAlert('Erro ao deletar anotação', 'danger');
    }
}

// ==================== FUNÇÕES UTILITÁRIAS ====================

function showAlert(message, type = 'info') {
    const alertContainer = document.getElementById('alertContainer');

    const alertId = 'alert_' + Date.now();
    const alertHtml = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert" id="${alertId}">
            <i class="bi bi-check-circle"></i> ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;

    alertContainer.innerHTML = alertHtml;

    // Auto-remove após 5 segundos
    setTimeout(() => {
        const alertEl = document.getElementById(alertId);
        if (alertEl) {
            const bsAlert = new bootstrap.Alert(alertEl);
            bsAlert.close();
        }
    }, 5000);
}

function formatDate(date) {
    const options = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('pt-BR', options);
}

function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Teclado atalho: Enter para salvar (Ctrl+Enter)
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter' && noteModal._isShown) {
        saveNote();
    }
});
