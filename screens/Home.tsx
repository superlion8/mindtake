import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-12 pb-4 shrink-0">
        <div className="flex flex-col">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Thursday, Oct 24
          </span>
          <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] text-slate-900 dark:text-white mt-0.5">
            Good Evening, Alex
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/egg')}
            className="group flex items-center justify-center w-10 h-10 rounded-full bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 hover:bg-amber-200 dark:hover:bg-amber-500/30 transition-all animate-pulse-glow shadow-sm ring-1 ring-amber-200 dark:ring-amber-500/30"
          >
            <span className="material-symbols-outlined icon-filled" style={{ fontSize: '24px' }}>egg_alt</span>
          </button>
          <button className="flex items-center justify-center w-10 h-10 rounded-full text-slate-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>settings</span>
          </button>
        </div>
      </div>

      {/* Stream Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between mt-2">
            <h3 className="text-base font-bold leading-tight text-slate-900 dark:text-white">Today's Stream</h3>
            <button className="text-xs font-semibold text-primary hover:text-primary/80">View All</button>
          </div>

          {/* Card 1: Marketing Idea */}
          <div onClick={() => navigate('/detail/1')} className="group relative flex flex-col gap-2 rounded-2xl bg-white dark:bg-surface-dark p-4 shadow-sm border border-slate-100 dark:border-white/5 active:scale-[0.99] transition-transform cursor-pointer">
            <div className="flex justify-between items-start">
              <p className="text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-200 line-clamp-2">
                Idea for the Q3 marketing strategy: focus on user retention loops using gamified badges.
              </p>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">14:30</span>
              <div className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-600"></div>
              <span className="text-[11px] font-medium text-primary">#marketing</span>
            </div>
          </div>

          {/* Card 2: Task */}
          <div onClick={() => navigate('/detail/2')} className="group relative flex flex-col gap-2 rounded-2xl bg-white dark:bg-surface-dark p-4 shadow-sm border border-slate-100 dark:border-white/5 active:scale-[0.99] transition-transform cursor-pointer">
            <p className="text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-200">
              Remember to buy milk and check the post office for the package from Mom.
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">12:15</span>
              <div className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-600"></div>
              <span className="material-symbols-outlined text-green-500" style={{ fontSize: '16px' }}>check_circle</span>
            </div>
          </div>

          {/* Card 3: Audio Note */}
          <div onClick={() => navigate('/trace')} className="group cursor-pointer relative flex flex-col gap-3 rounded-2xl bg-white dark:bg-surface-dark p-4 shadow-sm border border-slate-100 dark:border-white/5 active:scale-[0.99] transition-transform">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                <span className="material-symbols-outlined icon-filled" style={{ fontSize: '18px' }}>play_arrow</span>
              </div>
              {/* Fake waveform */}
              <div className="flex flex-1 items-center gap-0.5 h-6 opacity-70">
                {[3, 5, 4, 2, 4, 6, 3, 2, 5, 3, 4, 2, 5, 3, 6, 4, 2].map((h, i) => (
                    <div key={i} className={`w-1 rounded-full ${i % 2 === 0 ? 'bg-primary' : 'bg-slate-400 dark:bg-slate-500'}`} style={{ height: `${h * 4}px`}}></div>
                ))}
              </div>
              <span className="text-xs font-medium text-slate-500">0:42</span>
            </div>
            <p className="text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-400 italic">
              "Meeting notes regarding the new API endpoints..."
            </p>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">09:00</span>
              <div className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-600"></div>
              <span className="material-symbols-outlined text-slate-400 dark:text-slate-500" style={{ fontSize: '14px' }}>mic</span>
            </div>
          </div>
          <div className="h-24"></div>
        </div>
      </div>

      {/* Input Area */}
      <div className="relative z-20 w-full bg-background-light dark:bg-background-dark border-t border-slate-200 dark:border-white/5 pt-4 px-5 pb-[100px] shadow-[0_-8px_30px_rgba(0,0,0,0.04)] dark:shadow-[0_-8px_30px_rgba(0,0,0,0.2)]">
        <div className="flex flex-col gap-4">
          <div className="relative w-full">
            <textarea 
              className="w-full min-h-[120px] resize-none rounded-2xl bg-white dark:bg-surface-input border-none p-5 text-lg font-normal leading-relaxed text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#92afc9] focus:ring-2 focus:ring-primary/20 focus:outline-none shadow-sm transition-shadow" 
              placeholder="What's on your mind?"
            ></textarea>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex gap-1 bg-white dark:bg-surface-dark/50 rounded-xl p-1 shadow-sm">
              <button className="p-2.5 text-slate-500 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-white/5">
                <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>photo_camera</span>
              </button>
              <button className="p-2.5 text-slate-500 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-white/5">
                <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>tag</span>
              </button>
              <button className="p-2.5 text-slate-500 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-white/5">
                <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>location_on</span>
              </button>
            </div>
            <button className="group flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white shadow-lg shadow-primary/40 hover:scale-105 active:scale-95 transition-all duration-200 animate-pulse-glow">
              <span className="material-symbols-outlined group-hover:hidden icon-filled" style={{ fontSize: '28px' }}>mic</span>
              <span className="material-symbols-outlined hidden group-hover:block" style={{ fontSize: '28px' }}>graphic_eq</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;