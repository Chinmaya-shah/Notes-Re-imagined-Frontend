'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/utils/cn';
import { useUIStore } from '@/store/useUIStore';
import gsap from 'gsap';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: 'dashboard' },
  { label: 'Tasks', href: '/tasks', icon: 'assignment_turned_in' },
  { label: 'Notes', href: '/notes', icon: 'sticky_note_2' },
  { label: 'Calendar', href: '/calendar', icon: 'calendar_month' },
  { label: 'Reminders', href: '/reminders', icon: 'alarm' },
  { label: 'Settings', href: '/settings', icon: 'settings', bottom: true },
];

export const Sidebar = () => {
  const pathname = usePathname();
  const { isSidebarOpen, setSidebarOpen } = useUIStore();
  const sidebarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.innerWidth < 768) {
      if (isSidebarOpen) {
        gsap.to(sidebarRef.current, { x: 0, duration: 0.4, ease: 'power2.out' });
      } else {
        gsap.to(sidebarRef.current, { x: '-120%', duration: 0.4, ease: 'power2.in' });
      }
    }
  }, [isSidebarOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && sidebarRef.current) {
        gsap.set(sidebarRef.current, { clearProps: 'all' });
      } else if (!isSidebarOpen && sidebarRef.current) {
        gsap.set(sidebarRef.current, { x: '-120%' });
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isSidebarOpen]);

  return (
    <>
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <nav
        ref={sidebarRef}
        className={cn(
          'fixed left-0 md:left-0 top-0 md:top-0 bottom-0 md:bottom-0 w-72 bg-white border-r border-slate-100 flex-col p-6 gap-y-2 z-50 flex transform transition-transform duration-300',
          !isSidebarOpen && '-translate-x-full md:translate-x-0'
        )}
      >
        <div className="flex items-center justify-between gap-4 mb-8 pt-4 px-2">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white shrink-0">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>temp_preferences_custom</span>
            </div>
            <div>
              <h2 className="font-h3 text-xl font-bold text-slate-900 tracking-tight leading-tight">Notes Re-Immagined</h2>
            </div>
          </div>
          <button className="md:hidden text-slate-400 hover:text-slate-900" onClick={() => setSidebarOpen(false)}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex flex-col gap-2 flex-grow mt-4">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  if (window.innerWidth < 768) setSidebarOpen(false);
                }}
                className={cn(
                  'flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 ease-in-out font-medium',
                  item.bottom && 'mt-auto',
                  isActive
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                )}
              >
                <span
                  className={cn("material-symbols-outlined text-[20px]", !isActive && "group-hover:scale-110 transition-transform")}
                  style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
                >
                  {item.icon}
                </span>
                <span className="text-[14px]">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
};
