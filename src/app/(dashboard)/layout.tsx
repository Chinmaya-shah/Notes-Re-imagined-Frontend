import React from 'react';
import { Sidebar } from '@/components/shared/Sidebar';
import { Topbar } from '@/components/shared/Topbar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-on-background relative flex">
      <Sidebar />
      <Topbar />
      
      <main className="flex-1 w-full pt-24 pb-12 px-6 md:pl-[320px] md:pr-12 max-w-[1600px] mx-auto min-h-screen flex flex-col gap-xl transition-all duration-300">
        {children}
      </main>
    </div>
  );
}
