import { useState, useEffect } from 'react';
import NoteList from './components/NoteList';
import MarkdownPreview from './components/MarkdownPreview';
import type { Note } from './types';
import { loadNotes, saveNotes, createNote, updateNote, deleteNote } from './utils/storage';
import './App.css';

function App() {
  const [notes, setNotes] = useState<Note[]>(() => loadNotes());
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(() => {
    const loadedNotes = loadNotes();
    return loadedNotes.length > 0 ? loadedNotes[0].id : null;
  });
  const [searchQuery, setSearchQuery] = useState('');

  // 保存笔记
  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  // 创建新笔记
  const handleCreateNote = () => {
    const newNote = createNote();
    setNotes(prev => [newNote, ...prev]);
    setSelectedNoteId(newNote.id);
  };

  // 删除笔记
  const handleDeleteNote = (noteId: string) => {
    const updatedNotes = deleteNote(notes, noteId);
    setNotes(updatedNotes);
    if (selectedNoteId === noteId) {
      setSelectedNoteId(updatedNotes.length > 0 ? updatedNotes[0].id : null);
    }
  };

  // 选择笔记
  const handleSelectNote = (noteId: string) => {
    setSelectedNoteId(noteId);
  };

  // 更新笔记内容
  const handleUpdateNote = (content: string) => {
    if (!selectedNoteId) return;
    
    setNotes(prev => prev.map(note => {
      if (note.id === selectedNoteId) {
        const title = content.split('\n')[0].replace(/^#+\s*/, '') || 'Untitled Note';
        return updateNote(note, { content, title });
      }
      return note;
    }));
  };

  const selectedNote = notes.find(note => note.id === selectedNoteId) || null;

  return (
    <div className="app-container">
      {/* Left Sidebar - Note List */}
      <div className="sidebar">
        <NoteList
          notes={notes}
          selectedNoteId={selectedNoteId}
          onSelectNote={handleSelectNote}
          onDeleteNote={handleDeleteNote}
          onCreateNote={handleCreateNote}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      </div>

      {/* Right Side - Editor and Preview */}
      <div className="main-content">
        {/* Editor */}
        <div className="editor-panel">
          <div className="panel-header">
            <span className="panel-header-icon">✏️</span>
            <h3 className="panel-title">Editor</h3>
          </div>
          <textarea
            value={selectedNote?.content || ''}
            onChange={(e) => handleUpdateNote(e.target.value)}
            placeholder="Start writing in Markdown...&#10;&#10;# Heading&#10;**Bold text**&#10;*Italic*&#10;- List item&#10;`code`"
            className="editor-textarea"
            disabled={!selectedNote}
          />
        </div>

        {/* Preview */}
        <div className="preview-panel">
          <div className="panel-header">
            <span className="panel-header-icon">👁️</span>
            <h3 className="panel-title">Preview</h3>
          </div>
          {selectedNote ? (
            <MarkdownPreview note={selectedNote} />
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">📄</div>
              <div className="empty-state-text">Select or create a note to preview</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
