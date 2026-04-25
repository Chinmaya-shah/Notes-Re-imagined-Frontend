import { create } from 'zustand';
import { api } from '../services/api';

interface Note {
  _id: string;
  title: string;
  content: string;
  tags: string[];
  isPinned: boolean;
  createdAt?: string;
  updatedAt: string;
}

interface NotesState {
  notes: Note[];
  isLoading: boolean;
  error: string | null;
  fetchNotes: () => Promise<void>;
  createNote: (title: string, content: string) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
}

export const useNotesStore = create<NotesState>((set) => ({
  notes: [],
  isLoading: false,
  error: null,

  fetchNotes: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/notes');
      set({ notes: response.data.data.notes || response.data.data, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  createNote: async (title, content) => {
    try {
      const response = await api.post('/notes', { title, content });
      set((state) => ({ notes: [response.data.data || response.data.note, ...state.notes] }));
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  deleteNote: async (id) => {
    try {
      await api.delete(`/notes/${id}`);
      set((state) => ({ notes: state.notes.filter((n) => n._id !== id) }));
    } catch (err: any) {
      set({ error: err.message });
    }
  }
}));
