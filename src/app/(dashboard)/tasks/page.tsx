'use client';

import React, { useEffect, useState } from 'react';
import { PageTransition } from '@/animations/pageTransitions';
import { useTasksStore } from '@/store/useTasksStore';

interface Task {
  _id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  dueDate?: string;
}

// ── Inline form component ──────────────────────────────────────────────────────
function TaskForm({
  initial,
  onSave,
  onCancel,
  isLoading,
}: {
  initial?: { title: string; description: string };
  onSave: (title: string, description: string) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await onSave(title.trim(), description.trim());
  };

  return (
    <form onSubmit={handle} className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col gap-4 animate-in slide-in-from-top-4 fade-in duration-300">
      <input
        autoFocus
        className="w-full h-11 px-4 bg-white border border-slate-200 rounded-xl text-slate-900 text-[15px] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
        placeholder="Task title *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        className="w-full h-11 px-4 bg-white border border-slate-200 rounded-xl text-slate-900 text-[15px] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="h-10 px-5 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-100 transition-all"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isLoading || !title.trim()}
          className="h-10 px-6 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-all active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isLoading ? (
            <svg className="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
            </svg>
          ) : null}
          {initial ? 'Save changes' : 'Create task'}
        </button>
      </div>
    </form>
  );
}

// ── Task card ─────────────────────────────────────────────────────────────────
function TaskCard({
  task,
  onToggle,
  onDelete,
  onEdit,
}: {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
  onEdit: () => void;
}) {
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="group flex items-start gap-4 p-5 bg-white border border-slate-100 rounded-2xl hover:border-slate-200 hover:shadow-sm transition-all duration-200">
      {/* Checkbox */}
      <button
        onClick={onToggle}
        className={`mt-0.5 w-6 h-6 shrink-0 rounded-full border-2 flex items-center justify-center transition-all ${
          task.isCompleted
            ? 'bg-slate-900 border-slate-900 text-white'
            : 'border-slate-300 hover:border-slate-700'
        }`}
      >
        {task.isCompleted && <span className="material-symbols-outlined text-[14px]">check</span>}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className={`text-[15px] font-medium leading-snug transition-all ${task.isCompleted ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
          {task.title}
        </p>
        {task.description && (
          <p className="text-[13px] text-slate-500 mt-1 leading-relaxed">{task.description}</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
        <button
          onClick={onEdit}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all"
          title="Edit task"
        >
          <span className="material-symbols-outlined text-[16px]">edit</span>
        </button>
        {confirming ? (
          <div className="flex items-center gap-1">
            <button
              onClick={onDelete}
              className="h-8 px-3 rounded-lg bg-red-500 text-white text-xs font-semibold hover:bg-red-600 transition-all"
            >
              Delete
            </button>
            <button
              onClick={() => setConfirming(false)}
              className="h-8 px-3 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold hover:bg-slate-200 transition-all"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirming(true)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
            title="Delete task"
          >
            <span className="material-symbols-outlined text-[16px]">delete</span>
          </button>
        )}
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function TasksPage() {
  const { tasks, isLoading, error, fetchTasks, createTask, updateTask, toggleTask, deleteTask, clearError } = useTasksStore();
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isMutating, setIsMutating] = useState(false);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const handleCreate = async (title: string, description: string) => {
    setIsMutating(true);
    await createTask(title, description);
    setIsMutating(false);
    setIsCreating(false);
  };

  const handleUpdate = async (id: string, title: string, description: string) => {
    setIsMutating(true);
    await updateTask(id, title, description);
    setIsMutating(false);
    setEditingId(null);
  };

  const completedCount = tasks.filter((t) => t.isCompleted).length;

  return (
    <PageTransition className="flex flex-col gap-10">
      {/* Header */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 border-b border-slate-100 pb-8">
        <div>
          <h1 className="text-[42px] font-bold tracking-tight text-slate-900 mb-1 leading-none">Tasks</h1>
          <p className="text-slate-500 text-[15px]">
            {tasks.length > 0
              ? `${completedCount} of ${tasks.length} completed`
              : 'Manage your to-dos and project milestones.'}
          </p>
        </div>
        <button
          onClick={() => { setIsCreating(!isCreating); setEditingId(null); }}
          className="flex items-center gap-2 h-11 px-6 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-all active:scale-[0.97]"
        >
          <span className="material-symbols-outlined text-[18px]">{isCreating ? 'close' : 'add'}</span>
          {isCreating ? 'Cancel' : 'New Task'}
        </button>
      </section>

      {/* Error banner */}
      {error && (
        <div className="flex items-center gap-3 px-4 py-3.5 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm">
          <span className="material-symbols-outlined text-[18px] shrink-0">error</span>
          <span className="flex-1">{error}</span>
          <button onClick={clearError} className="text-red-400 hover:text-red-600">
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      )}

      {/* Create form */}
      {isCreating && (
        <TaskForm
          onSave={handleCreate}
          onCancel={() => setIsCreating(false)}
          isLoading={isMutating}
        />
      )}

      {/* List */}
      <div className="flex flex-col gap-3">
        {/* Loader */}
        {isLoading ? (
          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-[72px] rounded-2xl bg-slate-100 animate-pulse" />
            ))}
          </div>
        ) : tasks.length === 0 && !isCreating ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-[32px] text-slate-400">task_alt</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No tasks yet</h3>
            <p className="text-slate-500 text-[15px] max-w-[300px] leading-relaxed">You're all caught up! Hit "New Task" to start tracking your work.</p>
          </div>
        ) : (
          <>
            {/* Active tasks */}
            {tasks.filter((t) => !t.isCompleted).length > 0 && (
              <div className="flex flex-col gap-3">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-1">Active</p>
                {tasks.filter((t) => !t.isCompleted).map((task) => (
                  <div key={task._id}>
                    {editingId === task._id ? (
                      <TaskForm
                        initial={{ title: task.title, description: task.description }}
                        onSave={(t, d) => handleUpdate(task._id, t, d)}
                        onCancel={() => setEditingId(null)}
                        isLoading={isMutating}
                      />
                    ) : (
                      <TaskCard
                        task={task}
                        onToggle={() => toggleTask(task._id)}
                        onDelete={() => deleteTask(task._id)}
                        onEdit={() => { setEditingId(task._id); setIsCreating(false); }}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Completed tasks */}
            {tasks.filter((t) => t.isCompleted).length > 0 && (
              <div className="flex flex-col gap-3 mt-4">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-1">Completed</p>
                {tasks.filter((t) => t.isCompleted).map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onToggle={() => toggleTask(task._id)}
                    onDelete={() => deleteTask(task._id)}
                    onEdit={() => { setEditingId(task._id); setIsCreating(false); }}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </PageTransition>
  );
}
