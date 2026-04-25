import { create } from 'zustand';
import { api } from '../services/api';

interface Task {
  _id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  dueDate?: string;
}

interface TasksState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  fetchTasks: () => Promise<void>;
  createTask: (title: string, description: string) => Promise<void>;
  updateTask: (id: string, title: string, description: string) => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  clearError: () => void;
}

export const useTasksStore = create<TasksState>((set) => ({
  tasks: [],
  isLoading: false,
  error: null,

  clearError: () => set({ error: null }),

  fetchTasks: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/tasks');
      set({ tasks: response.data.data, isLoading: false });
    } catch (err: any) {
      set({ error: err.response?.data?.message || err.message, isLoading: false });
    }
  },

  createTask: async (title, description) => {
    try {
      const response = await api.post('/tasks', { title, description });
      set((state) => ({ tasks: [response.data.data, ...state.tasks] }));
    } catch (err: any) {
      set({ error: err.response?.data?.message || err.message });
    }
  },

  updateTask: async (id, title, description) => {
    try {
      const response = await api.patch(`/tasks/${id}`, { title, description });
      set((state) => ({
        tasks: state.tasks.map((t) => t._id === id ? response.data.data : t)
      }));
    } catch (err: any) {
      set({ error: err.response?.data?.message || err.message });
    }
  },

  toggleTask: async (id) => {
    try {
      const response = await api.patch(`/tasks/${id}/toggle`);
      set((state) => ({
        tasks: state.tasks.map((t) => t._id === id ? response.data.data : t)
      }));
    } catch (err: any) {
      set({ error: err.response?.data?.message || err.message });
    }
  },

  deleteTask: async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      set((state) => ({ tasks: state.tasks.filter((t) => t._id !== id) }));
    } catch (err: any) {
      set({ error: err.response?.data?.message || err.message });
    }
  }
}));
