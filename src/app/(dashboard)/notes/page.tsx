'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { InputField } from '@/components/ui/InputField';
import { PageTransition, ListStagger } from '@/animations/pageTransitions';
import { useNotesStore } from '@/store/useNotesStore';

// Curated minimalist Unsplash images for note headers
const abstractImages = [
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1604871000636-074fa5117945?q=80&w=600&auto=format&fit=crop"
];

export default function NotesPage() {
  const { notes, fetchNotes, createNote, deleteNote } = useNotesStore();
  const [isCreating, setIsCreating] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleCreate = async () => {
    if (title.trim()) {
      await createNote(title, content);
      setTitle('');
      setContent('');
      setIsCreating(false);
    }
  };

  return (
    <PageTransition className="flex flex-col gap-10">
      {/* Editorial Header */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 border-b border-slate-200 pb-8">
        <div>
          <h1 className="font-h1 text-[42px] tracking-tight text-slate-900 mb-2">Notes</h1>
          <p className="font-body-lg text-slate-500">Your personal archive of thoughts and ideas.</p>
        </div>
        <Button 
          variant="primary" 
          onClick={() => setIsCreating(!isCreating)}
          className="rounded-full px-6 py-2.5 text-sm bg-slate-900 hover:bg-slate-800"
        >
          <span className="material-symbols-outlined text-[18px] mr-2">{isCreating ? 'close' : 'add'}</span>
          {isCreating ? 'Cancel' : 'New Note'}
        </Button>
      </section>

      {/* Slide-down Creation Form */}
      {isCreating && (
        <div className="animate-in slide-in-from-top-4 fade-in duration-300">
          <Card className="flex flex-col gap-6 p-8 border-slate-200 shadow-md">
            <InputField label="Title" placeholder="Give your note a title..." value={title} onChange={(e) => setTitle(e.target.value)} className="text-lg font-medium" />
            <div className="flex flex-col gap-2 w-full">
              <textarea 
                placeholder="Start writing..." 
                value={content} 
                onChange={(e) => setContent(e.target.value)} 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 font-body-md text-slate-700 outline-none transition-all placeholder-slate-400 focus:border-slate-400 focus:bg-white min-h-[160px] resize-y"
              />
            </div>
            <div className="flex justify-end mt-2">
              <Button onClick={handleCreate} className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-8">Save Note</Button>
            </div>
          </Card>
        </div>
      )}

      {/* Strict Box Grid */}
      <ListStagger className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {notes.length === 0 && !isCreating ? (
          <div className="col-span-full flex flex-col items-center justify-center py-32 text-center w-full min-w-[320px]">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-[32px] text-slate-400">edit_document</span>
            </div>
            <h3 className="font-h3 text-xl text-slate-900 mb-2">Blank Canvas</h3>
            <p className="text-slate-500 w-[320px] mx-auto leading-relaxed whitespace-normal">You haven't written any notes yet. Click the button above to capture your first thought.</p>
          </div>
        ) : (
          notes.map((note, idx) => {
            const randomImage = abstractImages[idx % abstractImages.length];
            return (
              <div key={note._id} className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-[320px]">
                {/* Image Header */}
                <div className="h-32 w-full overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                  <img src={randomImage} alt="Note cover" className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700 ease-out" />
                  
                  {/* Delete Button overlaid on image */}
                  <button 
                    onClick={(e) => { e.preventDefault(); deleteNote(note._id); }} 
                    className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/90 backdrop-blur text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white"
                  >
                    <span className="material-symbols-outlined text-[16px]">delete</span>
                  </button>
                </div>
                
                {/* Content Body */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-h3 text-[18px] text-slate-900 mb-2 line-clamp-1">{note.title}</h3>
                  <p className="font-body-md text-sm text-slate-500 line-clamp-4 leading-relaxed flex-1">{note.content}</p>
                  
                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-400">
                      {new Date(note.updatedAt || note.createdAt || new Date()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </ListStagger>
    </PageTransition>
  );
}
