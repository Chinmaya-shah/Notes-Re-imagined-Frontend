import { create } from 'zustand';
import { api } from '../services/api';

interface Event {
  _id: string;
  title: string;
  date: string;
  time: string;
  type: string;
}

interface EventsState {
  events: Event[];
  isLoading: boolean;
  error: string | null;
  fetchEvents: () => Promise<void>;
  createEvent: (title: string, date: string, time: string, type: string) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
}

export const useEventsStore = create<EventsState>((set) => ({
  events: [],
  isLoading: false,
  error: null,

  fetchEvents: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/events');
      set({ events: response.data.data, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  createEvent: async (title, date, time, type) => {
    try {
      const response = await api.post('/events', { title, date, time, type });
      set((state) => ({ events: [...state.events, response.data.data] }));
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  deleteEvent: async (id) => {
    try {
      await api.delete(`/events/${id}`);
      set((state) => ({ events: state.events.filter((e) => e._id !== id) }));
    } catch (err: any) {
      set({ error: err.message });
    }
  }
}));
