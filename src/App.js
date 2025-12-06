import React from 'react';
import NoteList from './components/NoteList';
import NoteEditor from './components/NoteEditor';
import SyncStatus from './components/SyncStatus';

function App() {
  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">My Notes</h1>
        <SyncStatus />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <NoteEditor />
        </div>
        <div>
          <NoteList />
        </div>
      </div>
    </div>
  );
}

export default App;
