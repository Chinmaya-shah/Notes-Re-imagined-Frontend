'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUIStore } from '@/store/useUIStore';
import { useAuthStore } from '@/store/useAuthStore';

export const Topbar = () => {
  const { toggleSidebar } = useUIStore();
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    router.push('/login');
  };

  return (
    <header className="fixed top-0 right-0 left-0 md:left-72 h-20 bg-white/90 backdrop-blur-md flex justify-between items-center px-8 z-40 transition-all duration-200 border-b border-slate-100">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-slate-700 w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-100 active:scale-95 transition-all" onClick={toggleSidebar}>
          <span className="material-symbols-outlined text-[24px]">menu</span>
        </button>
      </div>

      <div className="flex items-center gap-4 text-slate-700 relative">
        <button className="text-slate-400 hover:text-slate-900 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:bg-slate-100 active:scale-95">
          <span className="material-symbols-outlined text-[20px]">notifications</span>
        </button>
        <button className="text-slate-400 hover:text-slate-900 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:bg-slate-100 active:scale-95">
          <span className="material-symbols-outlined text-[20px]">apps</span>
        </button>
        
        <div className="relative">
          <div 
            onClick={() => setShowDropdown(!showDropdown)}
            className="w-9 h-9 rounded-full overflow-hidden ml-2 cursor-pointer transition-transform hover:scale-105 active:scale-95 border border-slate-200 flex items-center justify-center bg-slate-50"
          >
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt="User profile" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-600 font-medium text-[13px]">
                {user?.name?.charAt(0) || 'U'}
              </div>
            )}
          </div>
          
          {showDropdown && (
            <div className="absolute right-0 top-[120%] w-48 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden flex flex-col z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="px-4 py-3 border-b border-slate-100">
                <p className="font-label-sm text-slate-400 text-[10px] uppercase">Signed in as</p>
                <p className="font-body-md text-sm font-medium text-slate-900 truncate">{user?.email || 'User'}</p>
              </div>
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition-colors w-full text-left font-medium"
              >
                <span className="material-symbols-outlined text-[16px]">logout</span>
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
