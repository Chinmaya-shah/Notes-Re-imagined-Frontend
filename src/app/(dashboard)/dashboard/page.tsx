'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { PageTransition, ListStagger } from '@/animations/pageTransitions';
import { useAuthStore } from '@/store/useAuthStore';
import { useNotesStore } from '@/store/useNotesStore';
import { useTasksStore } from '@/store/useTasksStore';

// Editorial Cover Image for the main dashboard widget
const COVER_IMAGE = "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1200&auto=format&fit=crop";

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { notes, fetchNotes } = useNotesStore();
  const { tasks, fetchTasks, toggleTask } = useTasksStore();

  useEffect(() => {
    fetchNotes();
    fetchTasks();
  }, [fetchNotes, fetchTasks]);

  const pendingTasks = tasks.filter(t => !t.isCompleted);

  return (
    <PageTransition className="flex flex-col gap-10">
      {/* Editorial Header */}
      <section className="flex flex-col gap-2">
        <h1 className="font-h1 text-[42px] tracking-tight text-slate-900">Good morning, {user?.name?.split(' ')[0] || 'there'}.</h1>
        <p className="font-body-lg text-slate-500">Here is your daily overview.</p>
      </section>

      {/* Hero Widget with Image */}
      <div className="w-full h-[320px] rounded-3xl overflow-hidden relative shadow-sm border border-slate-200 group">
        <img src={COVER_IMAGE} alt="Workspace" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 flex gap-10 text-white w-full">
          <div>
            <p className="text-white/70 text-sm font-semibold tracking-wider uppercase mb-1">Pending Tasks</p>
            <p className="text-5xl font-light tracking-tight">{pendingTasks.length}</p>
          </div>
          <div>
            <p className="text-white/70 text-sm font-semibold tracking-wider uppercase mb-1">Total Notes</p>
            <p className="text-5xl font-light tracking-tight">{notes.length}</p>
          </div>
          <div className="ml-auto mt-auto">
             <Button className="bg-white text-slate-900 hover:bg-slate-100 rounded-full px-6">Start your day</Button>
          </div>
        </div>
      </div>

      {/* Minimalist Grid: Notes & Tasks */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-2">
        {/* Top Tasks */}
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-4">
            <h3 className="font-h3 text-xl text-slate-900">Action Items</h3>
            <button className="text-sm font-semibold text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-wider">
              View all
            </button>
          </div>
          <ListStagger className="flex flex-col gap-3">
            {pendingTasks.slice(0, 4).map(task => (
              <div key={task._id} className="group flex items-center justify-between p-4 rounded-xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-4">
                  <button onClick={() => toggleTask(task._id)} className="w-6 h-6 rounded-full border-2 border-slate-300 flex items-center justify-center transition-all group-hover:border-slate-800 text-transparent hover:text-slate-800">
                    <span className="material-symbols-outlined text-[14px]">check</span>
                  </button>
                  <p className="font-body-md text-slate-700">{task.title}</p>
                </div>
              </div>
            ))}
            {pendingTasks.length === 0 && (
              <div className="py-12 text-center text-slate-400 font-body-md bg-slate-50 rounded-xl border border-dashed border-slate-200">
                You've cleared your task list!
              </div>
            )}
          </ListStagger>
        </div>

        {/* Recent Notes */}
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-4">
            <h3 className="font-h3 text-xl text-slate-900">Recent Notes</h3>
            <button className="text-sm font-semibold text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-wider">
              View all
            </button>
          </div>
          <ListStagger className="flex flex-col gap-3">
            {notes.slice(0, 3).map(note => (
              <div key={note._id} className="p-5 rounded-xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col gap-2 cursor-pointer">
                <h4 className="font-medium text-slate-900">{note.title}</h4>
                <p className="font-body-md text-sm text-slate-500 line-clamp-1">{note.content}</p>
              </div>
            ))}
            {notes.length === 0 && (
              <div className="py-12 text-center text-slate-400 font-body-md bg-slate-50 rounded-xl border border-dashed border-slate-200">
                No recent notes to display.
              </div>
            )}
          </ListStagger>
        </div>
      </section>
    </PageTransition>
  );
}
