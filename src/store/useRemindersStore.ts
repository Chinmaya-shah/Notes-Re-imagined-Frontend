import { create } from 'zustand';
import { api } from '../services/api';

interface Reminder {
  _id: string;
  title: string;
  time: string;
  isActive: boolean;
}

interface RemindersState {
  reminders: Reminder[];
  isLoading: boolean;
  error: string | null;
  fetchReminders: () => Promise<void>;
  createReminder: (title: string, time: string) => Promise<void>;
  toggleReminder: (id: string) => Promise<void>;
  deleteReminder: (id: string) => Promise<void>;
}

export const useRemindersStore = create<RemindersState>((set) => ({
  reminders: [],
  isLoading: false,
  error: null,

  fetchReminders: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/reminders');
      set({ reminders: response.data.data, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  createReminder: async (title, time) => {
    try {
      const response = await api.post('/reminders', { title, time });
      set((state) => ({ reminders: [response.data.data, ...state.reminders] }));
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  toggleReminder: async (id) => {
    try {
      const response = await api.patch(`/reminders/${id}/toggle`);
      set((state) => ({
        reminders: state.reminders.map((r) => r._id === id ? response.data.data : r)
      }));
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  deleteReminder: async (id) => {
    try {
      await api.delete(`/reminders/${id}`);
      set((state) => ({ reminders: state.reminders.filter((r) => r._id !== id) }));
    } catch (err: any) {
      set({ error: err.message });
    }
  }
}));
