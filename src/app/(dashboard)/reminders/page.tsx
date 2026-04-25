'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { InputField } from '@/components/ui/InputField';
import { PageTransition, ListStagger } from '@/animations/pageTransitions';
import { useRemindersStore } from '@/store/useRemindersStore';

export default function RemindersPage() {
  const { reminders, fetchReminders, createReminder, toggleReminder, deleteReminder } = useRemindersStore();
  const [isCreating, setIsCreating] = useState(false);
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');

  useEffect(() => {
    fetchReminders();
  }, [fetchReminders]);

  const handleCreate = async () => {
    if (title && time) {
      await createReminder(title, time);
      setTitle(''); setTime('');
      setIsCreating(false);
    }
  };

  return (
    <PageTransition className="flex flex-col gap-10">
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 border-b border-slate-200 pb-8">
        <div>
          <h1 className="font-h1 text-[42px] tracking-tight text-slate-900 mb-2">Reminders</h1>
          <p className="font-body-lg text-slate-500">Never miss an important deadline.</p>
        </div>
        <Button 
          variant="primary" 
          onClick={() => setIsCreating(!isCreating)}
          className="rounded-full px-6 py-2.5 text-sm bg-slate-900 hover:bg-slate-800"
        >
          <span className="material-symbols-outlined text-[18px] mr-2">{isCreating ? 'close' : 'add'}</span>
          {isCreating ? 'Cancel' : 'New Reminder'}
        </Button>
      </section>

      {isCreating && (
        <div className="animate-in slide-in-from-top-4 fade-in duration-300">
          <Card className="flex flex-col gap-6 p-8 border-slate-200 shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField label="Reminder Detail" placeholder="e.g., Take medication" value={title} onChange={(e) => setTitle(e.target.value)} />
              <InputField label="Time" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>
            <div className="flex justify-end mt-2">
              <Button onClick={handleCreate} className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-8">Add Reminder</Button>
            </div>
          </Card>
        </div>
      )}

      <ListStagger className="flex flex-col gap-4">
        {reminders.length === 0 && !isCreating ? (
          <div className="flex flex-col items-center justify-center py-32 text-center w-full min-w-[320px]">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-[32px] text-slate-400">alarm</span>
            </div>
            <h3 className="font-h3 text-xl text-slate-900 mb-2">No active reminders</h3>
            <p className="text-slate-500 w-[320px] mx-auto leading-relaxed whitespace-normal">Set an alert above for an upcoming deadline or habit.</p>
          </div>
        ) : (
          reminders.map(rem => (
            <Card key={rem._id} hoverEffect className="group flex items-center justify-between !p-5 border-slate-100">
              <div className="flex items-center gap-5">
                <button onClick={() => toggleReminder(rem._id)} className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${!rem.isActive ? 'bg-slate-900 border-slate-900 text-white' : 'border-slate-300 hover:border-slate-800 text-transparent'}`}>
                  <span className="material-symbols-outlined text-[14px]">check</span>
                </button>
                <div className="flex flex-col">
                  <p className={`font-h3 text-[16px] transition-all ${!rem.isActive ? 'text-slate-400 line-through' : 'text-slate-900'}`}>{rem.title}</p>
                  <p className="font-body-md text-[13px] text-slate-500 mt-1">{rem.time}</p>
                </div>
              </div>
              <button onClick={() => deleteReminder(rem._id)} className="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100">
                <span className="material-symbols-outlined text-[20px]">delete</span>
              </button>
            </Card>
          ))
        )}
      </ListStagger>
    </PageTransition>
  );
}
