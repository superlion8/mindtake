import React from 'react';
import { useNavigate } from 'react-router-dom';

const TopicDetail: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark min-h-screen">
      {/* Top App Bar */}
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/50">
        <div className="flex items-center justify-between px-4 h-14">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center justify-center size-10 -ml-2 rounded-full text-slate-600 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-white">Topic Detail</h2>
          <div className="flex items-center gap-1">
            <button className="flex items-center justify-center size-10 rounded-full text-slate-600 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined">ios_share</span>
            </button>
            <button className="flex items-center justify-center size-10 -mr-2 rounded-full text-slate-600 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 pt-6 pb-32 flex flex-col gap-8 overflow-y-auto no-scrollbar">
        {/* Header & AI Summary */}
        <div className="flex flex-col gap-5">
          <h1 className="text-[32px] font-extrabold tracking-tight leading-[1.1] text-slate-900 dark:text-white">
            Deep Learning Ethics
          </h1>
          
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 via-[#1387ec15] to-purple-500/10 dark:from-primary/20 dark:via-[#1387ec25] dark:to-purple-500/10 p-4 border border-primary/10 dark:border-white/5">
            <div className="absolute -top-10 -right-10 size-32 rounded-full bg-primary/20 blur-3xl"></div>
            <div className="relative flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5 text-primary">
                <span className="material-symbols-outlined icon-filled" style={{ fontSize: '20px' }}>auto_awesome</span>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-xs font-bold uppercase tracking-wider text-primary">AI Summary</h3>
                <p className="text-[15px] font-medium leading-relaxed text-slate-700 dark:text-slate-200">
                  Your thoughts converge on the risks of bias in training data and the need for transparent auditing.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Claims Stack */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Claims Generated</h3>
            <div className="flex items-center gap-1 text-primary">
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>sort</span>
              <span className="text-xs font-bold">Newest</span>
            </div>
          </div>

          {/* Card 1 */}
          <article className="group relative flex flex-col gap-4 rounded-xl bg-card-light dark:bg-card-dark p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none border border-slate-100 dark:border-white/5">
            <div className="flex flex-col gap-3">
              <p className="text-[19px] font-bold leading-snug text-slate-900 dark:text-white">
                Transparency is the only antidote to black-box bias.
              </p>
              <ul className="flex flex-col gap-2 pl-1">
                <li className="flex items-start gap-3">
                  <span className="mt-2 size-1.5 rounded-full bg-primary flex-shrink-0"></span>
                  <span className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                    Recent studies show 40% error rate in facial recognition for minority groups.
                  </span>
                </li>
              </ul>
            </div>
            <div className="mt-2 flex items-center justify-between pt-2">
              <button onClick={() => navigate('/trace')} className="flex items-center gap-1.5 px-2 py-1.5 -ml-2 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-primary transition-colors">
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>description</span>
                View Source
              </button>
              <button onClick={() => navigate('/studio')} className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/25 hover:bg-blue-600 transition-all active:scale-[0.98]">
                <span className="material-symbols-outlined icon-filled" style={{ fontSize: '18px' }}>draw</span>
                Generate Post
              </button>
            </div>
          </article>

           {/* Card 2 */}
           <article className="group relative flex flex-col gap-4 rounded-xl bg-card-light dark:bg-card-dark p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none border border-slate-100 dark:border-white/5">
            <div className="flex flex-col gap-3">
              <p className="text-[19px] font-bold leading-snug text-slate-900 dark:text-white">
                Regulation stifles innovation less than litigation will.
              </p>
              <ul className="flex flex-col gap-2 pl-1">
                <li className="flex items-start gap-3">
                  <span className="mt-2 size-1.5 rounded-full bg-primary flex-shrink-0"></span>
                  <span className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                    Comparing current EU AI Act proposals to GDPR rollout impact.
                  </span>
                </li>
              </ul>
            </div>
            <div className="mt-2 flex items-center justify-between pt-2">
              <button className="flex items-center gap-1.5 px-2 py-1.5 -ml-2 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-primary transition-colors">
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>description</span>
                View Source
              </button>
              <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/25 hover:bg-blue-600 transition-all active:scale-[0.98]">
                <span className="material-symbols-outlined icon-filled" style={{ fontSize: '18px' }}>draw</span>
                Generate Post
              </button>
            </div>
          </article>

           {/* Card 3 */}
           <article className="group relative flex flex-col gap-4 rounded-xl bg-card-light dark:bg-card-dark p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none border border-slate-100 dark:border-white/5 opacity-80">
            <div className="flex flex-col gap-3">
              <p className="text-[19px] font-bold leading-snug text-slate-900 dark:text-white">
                Ethical debt compounds faster than technical debt.
              </p>
              <ul className="flex flex-col gap-2 pl-1">
                <li className="flex items-start gap-3">
                  <span className="mt-2 size-1.5 rounded-full bg-slate-400 dark:bg-slate-600 flex-shrink-0"></span>
                  <span className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                    Historical analysis of social media algorithms from 2012-2020.
                  </span>
                </li>
              </ul>
            </div>
            <div className="mt-2 flex items-center justify-between pt-2">
              <button className="flex items-center gap-1.5 px-2 py-1.5 -ml-2 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-primary transition-colors">
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>description</span>
                View Source
              </button>
              <button className="flex items-center gap-2 rounded-lg bg-slate-200 dark:bg-slate-700/50 px-4 py-2.5 text-sm font-bold text-slate-600 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-700 transition-all active:scale-[0.98]">
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>draw</span>
                Draft
              </button>
            </div>
          </article>
        </div>
      </main>

      {/* Raw Timeline Drawer Trigger */}
      <div className="fixed bottom-0 left-0 right-0 z-40 mx-auto max-w-md w-full">
        <button className="w-full group flex flex-col items-center justify-start rounded-t-3xl bg-card-light dark:bg-[#151e26] p-4 pb-8 shadow-[0_-4px_20px_rgba(0,0,0,0.2)] dark:shadow-[0_-4px_20px_rgba(0,0,0,0.5)] border-t border-slate-200 dark:border-slate-800 transition-transform active:translate-y-1">
          <div className="h-1 w-12 rounded-full bg-slate-300 dark:bg-slate-600 mb-4"></div>
          <div className="w-full flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center size-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <span className="material-symbols-outlined">history</span>
              </div>
              <div className="flex flex-col items-start">
                <span className="text-sm font-bold text-slate-900 dark:text-white">Raw Timeline</span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">14 notes hidden</span>
              </div>
            </div>
            <span className="material-symbols-outlined text-slate-400 dark:text-slate-500">expand_less</span>
          </div>
        </button>
      </div>
    </div>
  );
};

export default TopicDetail;