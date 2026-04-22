import type { Note } from '../types';

interface NoteListProps {
  notes: Note[];
  selectedNoteId: string | null;
  onSelectNote: (noteId: string) => void;
  onDeleteNote: (noteId: string) => void;
  onCreateNote: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const NoteList: React.FC<NoteListProps> = ({
  notes,
  selectedNoteId,
  onSelectNote,
  onDeleteNote,
  onCreateNote,
  searchQuery,
  onSearchChange,
}) => {
  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="sidebar">
      {/* Header */}
      <div className="sidebar-header">
        <h2 className="sidebar-title">My Notes</h2>
        <button
          onClick={onCreateNote}
          className="new-note-btn"
        >
          <span>+</span> New Note
        </button>
      </div>

      {/* Search */}
      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Search notes..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Note List */}
      <div className="note-list">
        {filteredNotes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">{searchQuery ? '🔍' : '📝'}</div>
            <div className="empty-state-text">
              {searchQuery ? 'No notes found' : 'Create your first note!'}
            </div>
          </div>
        ) : (
          filteredNotes.map(note => (
            <div
              key={note.id}
              className={`note-item ${selectedNoteId === note.id ? 'selected' : ''}`}
              onClick={() => onSelectNote(note.id)}
            >
              <div className="note-item-header">
                <h3 className="note-item-title">
                  {note.title}
                </h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteNote(note.id);
                  }}
                  className="note-item-delete"
                  title="Delete note"
                >
                  ×
                </button>
              </div>
              <div className="note-item-date">
                {new Date(note.updatedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
              <p className="note-item-preview">
                {note.content.replace(/[#*`_>-]/g, '').substring(0, 120)}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NoteList;
