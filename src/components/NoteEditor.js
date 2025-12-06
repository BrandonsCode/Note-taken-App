import React from 'react';

function NoteEditor() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Editor</h2>
      <textarea className="w-full h-48 p-2 border rounded" placeholder="Start writing your note..."></textarea>
      <button className="bg-blue-500 text-white px-4 py-2 rounded mt-2">Save Note</button>
    </div>
  );
}

export default NoteEditor;
