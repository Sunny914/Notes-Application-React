import React, { useState, useEffect } from 'react';
import { apiCall } from './api/apiClient';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [formData, setFormData] = useState({ title: '', content: '' });

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const data = await apiCall('/notes');
      setNotes(data.notes);
    } catch (error) {
      console.error('Failed to fetch notes:', error);
    }
  };

  const saveNote = async () => {
    try {
      if (editingNote) {
        const data = await apiCall(`/notes/${editingNote.id}`, {
          method: 'PUT',
          body: JSON.stringify({ ...formData, version: editingNote.version }),
        });
        setNotes(notes.map(n => n.id === editingNote.id ? data : n));
      } else {
        const data = await apiCall('/notes', {
          method: 'POST',
          body: JSON.stringify(formData),
        });
        setNotes([data, ...notes]);
      }
      
      setFormData({ title: '', content: '' });
      setEditingNote(null);
    } catch (error) {
      alert(error.message);
    }
  };

  const editNote = (note) => {
    setEditingNote(note);
    setFormData({ title: note.title, content: note.content });
  };

  const deleteNote = async (id) => {
    if (window.confirm('Delete this note?')) {
      try {
        await apiCall(`/notes/${id}`, { method: 'DELETE' });
        setNotes(notes.filter(n => n.id !== id));
      } catch (error) {
        alert(error.message);
      }
    }
  };

  return (
    <div>
      <h2>My Notes</h2>
      <div>
        <input
          type="text"
          placeholder="Note title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        <textarea
          placeholder="Write your note here..."
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
        />
        <button onClick={saveNote}>
          {editingNote ? 'Update' : 'Create'} Note
        </button>
      </div>
      <div>
        {notes.map((note) => (
          <div key={note.id}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <button onClick={() => editNote(note)}>Edit</button>
            <button onClick={() => deleteNote(note.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notes;