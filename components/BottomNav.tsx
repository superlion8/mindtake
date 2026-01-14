import React from 'react';
import { NavLink } from 'react-router-dom';

const BottomNav: React.FC = () => {
  return (
    <nav className="absolute bottom-0 w-full z-30 border-t border-slate-200 dark:border-white/5 bg-white/90 dark:bg-[#192733]/95 backdrop-blur-md pb-6 pt-2">
      <div className="flex items-center justify-around px-2">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `flex flex-1 flex-col items-center justify-end gap-1 transition-colors ${isActive ? 'text-primary' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'}`
          }
        >
          <span className="material-symbols-outlined text-[28px] icon-filled">home</span>
          <span className="text-[10px] font-bold">Home</span>
        </NavLink>

        {/* Floating Action Button */}
        <div className="-mt-8">
           <button className="flex items-center justify-center size-14 rounded-full bg-primary text-white shadow-lg shadow-primary/40 hover:scale-105 active:scale-95 transition-all">
             <span className="material-symbols-outlined text-[32px]">add</span>
           </button>
        </div>

        <NavLink 
          to="/library" 
          className={({ isActive }) => 
            `flex flex-1 flex-col items-center justify-end gap-1 transition-colors ${isActive ? 'text-primary' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'}`
          }
        >
           <span className="material-symbols-outlined text-[28px] icon-filled">local_library</span>
           <span className="text-[10px] font-medium">Library</span>
        </NavLink>

        <NavLink 
          to="/profile" 
          className={({ isActive }) => 
            `flex flex-1 flex-col items-center justify-end gap-1 transition-colors ${isActive ? 'text-primary' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'}`
          }
        >
          <span className="material-symbols-outlined text-[28px] icon-filled">person</span>
          <span className="text-[10px] font-medium">Profile</span>
        </NavLink>
      </div>
    </nav>
  );
};

export default BottomNav;