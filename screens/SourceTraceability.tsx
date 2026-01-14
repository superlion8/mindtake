import React from 'react';
import { useNavigate } from 'react-router-dom';

const SourceTraceability: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="absolute inset-0 z-50 overflow-hidden font-display text-slate-900 dark:text-white">
      {/* Background (Blurred version of previous screen) */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center cursor-pointer"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop')",
          filter: "blur(8px) brightness(0.5)"
        }}
        onClick={() => navigate(-1)}
      ></div>

      {/* Drawer Container */}
      <div className="relative flex h-screen w-full flex-col justify-end pointer-events-none">
        <div className="w-full bg-background-light dark:bg-background-dark rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.5)] flex flex-col max-h-[90vh] animate-slide-up relative z-10 pointer-events-auto">
          
          {/* Drag Handle */}
          <div className="flex flex-col items-center pt-3 pb-2 w-full cursor-grab active:cursor-grabbing">
            <div className="h-1.5 w-12 rounded-full bg-slate-300 dark:bg-slate-600"></div>
          </div>

          {/* Header */}
          <div className="px-8 pt-6 pb-2">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-primary text-[20px] icon-filled">auto_awesome</span>
              <span className="text-xs font-bold tracking-widest uppercase text-primary">Insight Evidence</span>
            </div>
            <h2 className="text-slate-900 dark:text-white text-3xl font-serif font-bold leading-tight mb-3">Source Traceability</h2>
            <p className="text-slate-500 dark:text-slate-400 text-[15px] font-medium leading-relaxed">
              AI generated this insight based on <span className="text-slate-900 dark:text-white font-bold">3 of your notes</span>. Swipe to verify the context.
            </p>
          </div>

          {/* Carousel */}
          <div className="flex-1 overflow-y-auto py-6 no-scrollbar">
            <div className="flex overflow-x-auto snap-x snap-mandatory px-8 gap-4 pb-4 no-scrollbar">
              
              {/* Card 1 */}
              <div className="snap-center shrink-0 w-full max-w-[320px] flex flex-col bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 relative group transition-colors">
                <div className="flex items-center gap-2 mb-6">
                  <span className="material-symbols-outlined text-slate-400 text-lg">calendar_today</span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Oct 12, 10:42 PM</span>
                </div>
                <div className="flex-1 overflow-hidden mb-4">
                  <p className="text-slate-400 dark:text-slate-500 text-lg leading-relaxed font-serif">
                    ...feeling really tired today but I pushed through. <span className="bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300 font-semibold px-1 py-0.5 rounded box-decoration-clone leading-[1.8]">Just showing up</span> <span className="bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300 font-semibold px-1 py-0.5 rounded box-decoration-clone leading-[1.8]">every day matters more than the</span> <span className="bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300 font-semibold px-1 py-0.5 rounded box-decoration-clone leading-[1.8]">quality of the work right now.</span> That's what I need to remember whenever doubt creeps in...
                  </p>
                </div>
                <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-700/50 flex justify-end">
                  <span className="text-xs text-slate-400 italic font-serif">Found in "Daily Journal"</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="snap-center shrink-0 w-full max-w-[320px] flex flex-col bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 relative group">
                <div className="flex items-center gap-2 mb-6">
                  <span className="material-symbols-outlined text-slate-400 text-lg">calendar_today</span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Oct 14, 08:15 AM</span>
                </div>
                <div className="flex-1 overflow-hidden mb-4">
                  <p className="text-slate-400 dark:text-slate-500 text-lg leading-relaxed font-serif">
                    <span className="text-slate-400 dark:text-slate-500">Woke up early again. </span>
                    <span className="bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300 font-semibold px-1 py-0.5 rounded box-decoration-clone leading-[1.8]">Consistency is the only metric that matters right now</span>
                    <span className="text-slate-400 dark:text-slate-500"> while I build the habit. The output can be improved later.</span>
                  </p>
                </div>
                <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-700/50 flex justify-end">
                  <span className="text-xs text-slate-400 italic font-serif">Found in "Morning Pages"</span>
                </div>
              </div>

            </div>

            {/* Pagination Indicators */}
            <div className="flex w-full flex-row items-center justify-center gap-2 mt-4">
              <div className="h-2 rounded-full bg-primary transition-all duration-300 w-8"></div>
              <div className="h-2 w-2 rounded-full bg-slate-200 dark:bg-slate-700"></div>
              <div className="h-2 w-2 rounded-full bg-slate-200 dark:bg-slate-700"></div>
            </div>
          </div>

          {/* Sticky Actions */}
          <div className="px-8 pb-10 pt-4 bg-background-light dark:bg-background-dark rounded-b-3xl">
            <div className="flex justify-between items-center px-4">
              <button className="flex flex-col items-center justify-center gap-2 group transition-colors">
                <div className="h-12 w-12 rounded-full flex items-center justify-center bg-red-100 dark:bg-red-900/20 text-red-500 dark:text-red-400 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined icon-filled text-[22px]">report_problem</span>
                </div>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Inaccurate</span>
              </button>

              <button className="flex flex-col items-center justify-center gap-2 group transition-colors">
                <div className="h-12 w-12 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 group-hover:bg-primary/20 group-hover:text-primary transition-all group-hover:scale-110">
                  <span className="material-symbols-outlined text-[22px]">edit_note</span>
                </div>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Edit Source</span>
              </button>

              <button className="flex flex-col items-center justify-center gap-2 group transition-colors">
                <div className="h-12 w-12 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 group-hover:bg-slate-200 dark:group-hover:bg-slate-700 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[22px]">visibility_off</span>
                </div>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Hide</span>
              </button>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default SourceTraceability;