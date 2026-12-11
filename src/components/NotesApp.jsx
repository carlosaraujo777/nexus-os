import { useState, useEffect } from 'react';
import { StickyNote, Trash2, Check } from 'lucide-react';

const STORAGE_KEY = 'nexus_quick_notes_v1';

export function NotesApp() {
  const [note, setNote] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) || '';
  });
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, note);
    setSavedFeedback(true);

    const timer = setTimeout(() => {
      setSavedFeedback(false);
    }, 900);

    return () => clearTimeout(timer);
  }, [note]);

  const handleClear = () => {
    setNote('');
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="notes-container">
      <div className="notes-toolbar">
        <div className="notes-title-row">
          <StickyNote size={15} className="notes-icon" />
          <span>Bloco de Notas</span>
        </div>

        <div className="notes-actions">
          <span className={`notes-status ${savedFeedback ? 'visible' : ''}`}>
            <Check size={13} />
            <span>Salvo</span>
          </span>

          <button
            className="notes-clear-btn"
            onClick={handleClear}
            title="Limpar notas"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <textarea
        className="notes-textarea"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Escreva ideias, comandos, lembretes ou rascunhos aqui..."
      />
    </div>
  );
}