'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { InputField } from '@/components/ui/InputField';
import { PageTransition, ListStagger } from '@/animations/pageTransitions';
import { useEventsStore } from '@/store/useEventsStore';

export default function CalendarPage() {
  const { events, fetchEvents, createEvent, deleteEvent } = useEventsStore();
  const [isCreating, setIsCreating] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const handleCreate = async () => {
    if (title && date && time) {
      await createEvent(title, date, time, 'meeting');
      setTitle(''); setDate(''); setTime('');
      setIsCreating(false);
    }
  };

  return (
    <PageTransition className="flex flex-col gap-10">
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 border-b border-slate-200 pb-8">
        <div>
          <h1 className="font-h1 text-[42px] tracking-tight text-slate-900 mb-2">Calendar</h1>
          <p className="font-body-lg text-slate-500">Your upcoming schedule and events.</p>
        </div>
        <Button 
          variant="primary" 
          onClick={() => setIsCreating(!isCreating)}
          className="rounded-full px-6 py-2.5 text-sm bg-slate-900 hover:bg-slate-800"
        >
          <span className="material-symbols-outlined text-[18px] mr-2">{isCreating ? 'close' : 'add'}</span>
          {isCreating ? 'Cancel' : 'New Event'}
        </Button>
      </section>

      {isCreating && (
        <div className="animate-in slide-in-from-top-4 fade-in duration-300">
          <Card className="flex flex-col gap-6 p-8 border-slate-200 shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <InputField label="Event Title" placeholder="Sync Meeting" value={title} onChange={(e) => setTitle(e.target.value)} />
              <InputField label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              <InputField label="Time" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>
            <div className="flex justify-end mt-2">
              <Button onClick={handleCreate} className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-8">Add Event</Button>
            </div>
          </Card>
        </div>
      )}

      <ListStagger className="flex flex-col gap-4">
        {events.length === 0 && !isCreating ? (
          <div className="flex flex-col items-center justify-center py-32 text-center w-full min-w-[320px]">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-[32px] text-slate-400">calendar_month</span>
            </div>
            <h3 className="font-h3 text-xl text-slate-900 mb-2">Schedule is clear</h3>
            <p className="text-slate-500 w-[320px] mx-auto leading-relaxed whitespace-normal">Enjoy your free time or schedule a new event.</p>
          </div>
        ) : (
          events.map(event => (
            <Card key={event._id} hoverEffect className="group flex items-center justify-between !p-5 border-slate-100">
              <div className="flex items-center gap-5">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500">
                  <span className="material-symbols-outlined text-[20px]">event</span>
                </div>
                <div className="flex flex-col">
                  <p className="font-h3 text-[16px] text-slate-900">{event.title}</p>
                  <p className="font-body-md text-[13px] text-slate-500 mt-1">{new Date(event.date).toLocaleDateString()} at {event.time}</p>
                </div>
              </div>
              <button onClick={() => deleteEvent(event._id)} className="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100">
                <span className="material-symbols-outlined text-[20px]">delete</span>
              </button>
            </Card>
          ))
        )}
      </ListStagger>
    </PageTransition>
  );
}
