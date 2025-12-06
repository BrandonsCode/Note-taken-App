import {create} from 'zustand';
import localforage from 'localforage';

const useStore = create((set) => ({
  notes: [],
  isOnline: navigator.onLine,
  actions: {
    setNotes: (notes) => set({ notes }),
    addNote: (note) => set((state) => ({ notes: [...state.notes, note] })),
    updateNote: (updatedNote) => set((state) => ({
      notes: state.notes.map(note => note.id === updatedNote.id ? updatedNote : note)
    })),
    setIsOnline: (isOnline) => set({ isOnline }),
  }
}));

export default useStore;
