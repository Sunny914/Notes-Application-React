import React from 'react';

const NoteCard = ({ note, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold">{note.title}</h3>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(note)}
            className="text-blue-500 hover:text-blue-700 text-sm"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="text-red-500 hover:text-red-700 text-sm"
          >
            Delete
          </button>
        </div>
      </div>
      <p className="text-gray-700 mb-2">{note.content}</p>
      <div className="text-xs text-gray-500">
        Created: {new Date(note.createdAt).toLocaleString()}
        {note.updatedAt !== note.createdAt && (
          <span> • Updated: {new Date(note.updatedAt).toLocaleString()}</span>
        )}
        <span> • Version: {note.version}</span>
      </div>
    </div>
  );
};

export default NoteCard;