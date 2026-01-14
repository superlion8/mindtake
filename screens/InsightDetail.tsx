import React from 'react';
import { useNavigate } from 'react-router-dom';

const InsightDetail: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark min-h-screen">
      {/* Top Bar */}
      <div className="sticky top-0 z-50 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md p-4 pb-2 justify-between border-b border-gray-200 dark:border-white/10">
        <button 
          onClick={() => navigate(-1)}
          className="text-slate-900 dark:text-white flex size-10 shrink-0 items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors"
        >
          <span className="material-symbols-outlined text-[24px]">arrow_back_ios_new</span>
        </button>
        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
            Oct 24, 10:43 AM
        </h2>
        <div className="flex w-10 items-center justify-end">
          <button className="flex size-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent text-slate-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-[24px]">more_horiz</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-24 no-scrollbar">
        {/* AI Insight Card */}
        <div className="p-4">
          <div className="relative overflow-hidden rounded-xl shadow-lg ring-1 ring-primary/20 dark:ring-primary/40 bg-gradient-to-br from-primary/10 to-transparent dark:from-primary/20 dark:to-background-dark">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/20 blur-3xl"></div>
            <div className="relative z-10 flex flex-col items-stretch justify-start p-6">
              <div className="flex w-full items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <span className="flex items-center justify-center bg-primary text-white p-1 rounded-full">
                    <span className="material-symbols-outlined text-[16px] icon-filled">auto_awesome</span>
                  </span>
                  <p className="text-primary font-semibold text-xs uppercase tracking-wider">AI Processed</p>
                </div>
                <span className="material-symbols-outlined text-primary/50 text-[20px] icon-filled">bookmark</span>
              </div>
              <div className="flex flex-col gap-3">
                <p className="text-slate-900 dark:text-white tracking-tight text-2xl font-bold leading-tight">
                    Core Insight
                </p>
                <p className="text-slate-700 dark:text-gray-200 text-lg font-medium leading-relaxed">
                    "Procrastination is often less about laziness and more about emotional regulation—specifically, the fear of failure or anxiety about the task at hand."
                </p>
              </div>
            </div>
            <div className="absolute bottom-0 right-0 h-24 w-full opacity-10 dark:opacity-20 pointer-events-none" style={{ background: 'linear-gradient(to top, #1387ec, transparent)' }}></div>
          </div>
        </div>

        <div className="px-4 py-2">
          <div className="h-px w-full bg-gray-200 dark:bg-white/10"></div>
        </div>

        {/* Original Source */}
        <div className="pt-2 px-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-gray-500 text-[20px] icon-filled">format_quote</span>
            <h3 className="text-slate-500 dark:text-gray-400 text-sm font-bold uppercase tracking-wider">Original Source</h3>
          </div>
        </div>

        <div className="px-4 py-2">
          <p className="text-slate-800 dark:text-gray-300 text-base font-normal leading-7">
              I've been thinking a lot about why I put things off. It feels like I just don't want to do the work, like I'm being lazy. But when I really sit with the feeling, it's more like a knot in my stomach.
          </p>
        </div>

        <div className="px-4 py-2">
          <p className="text-slate-800 dark:text-gray-300 text-base font-normal leading-7">
              It's distinct anxiety. I'm worried it won't be good enough, so I delay starting to avoid that potential negative outcome. It's an emotional regulation problem, not a time management one. whenever I try to force myself to just "work harder," I end up more paralyzed.
          </p>
        </div>

        <div className="px-4 py-2">
          <p className="text-slate-800 dark:text-gray-300 text-base font-normal leading-7">
              Maybe the solution isn't a better calendar app, but figuring out how to be okay with messy first drafts.
          </p>
        </div>

        {/* Metadata Footer */}
        <div className="px-4 pt-6 pb-2">
          <div className="flex items-center gap-4 text-xs text-gray-400 dark:text-gray-600 font-mono">
            <span>Token Usage: 452</span>
            <span>•</span>
            <span>Model: GPT-4o</span>
          </div>
        </div>
      </div>

      {/* Floating Action Bar */}
      <div className="absolute bottom-6 left-0 right-0 px-6 flex justify-center z-50">
        <div className="flex items-center gap-3 p-1.5 bg-white dark:bg-surface-dark border border-gray-200 dark:border-white/10 shadow-xl rounded-full backdrop-blur-xl">
          <button className="flex items-center gap-2 px-5 py-3 rounded-full bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 text-slate-900 dark:text-white transition-colors">
            <span className="material-symbols-outlined text-[20px]">edit</span>
            <span className="text-sm font-bold">Refine</span>
          </button>
          <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all active:scale-95">
            <span className="material-symbols-outlined text-[20px]">check</span>
            <span className="text-sm font-bold">Approve</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default InsightDetail;