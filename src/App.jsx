import React, { useState, useEffect } from 'react';
import { fetchNotes, saveNote, deleteNote } from './notes';
import NoteCard from './components/NoteCard';
import AuthForm from './components/AuthForm';

function App() {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [formData, setFormData] = useState({ title: '', content: '' });
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      loadNotes();
    }
  }, [token]);

  const loadNotes = async () => {
    const data = await fetchNotes(token);
    setNotes(data.notes);
  };

  const handleSaveNote = async () => {
    const savedNote = await saveNote(formData, editingNote, token);
    if (editingNote) {
      setNotes(notes.map(note => (note.id === savedNote.id ? savedNote : note)));
    } else {
      setNotes([savedNote, ...notes]);
    }
    setFormData({ title: '', content: '' });
    setEditingNote(null);
  };

  const handleDeleteNote = async (id) => {
    await deleteNote(id, token);
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div className="app">
      <AuthForm setToken={setToken} />
      <div className="notes-container">
        {notes.map(note => (
          <NoteCard
            key={note.id}
            note={note}
            onEdit={() => {
              setEditingNote(note);
              setFormData({ title: note.title, content: note.content });
            }}
            onDelete={() => handleDeleteNote(note.id)}
          />
        ))}
      </div>
      <div className="note-form">
        <input
          type="text"
          placeholder="Note title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        <textarea
          placeholder="Note content"
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
        />
        <button onClick={handleSaveNote}>
          {editingNote ? 'Update Note' : 'Create Note'}
        </button>
      </div>
    </div>
  );
}

export default App;