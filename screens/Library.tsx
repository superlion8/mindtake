import React from 'react';
import { useNavigate } from 'react-router-dom';

const Library: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
      {/* Search Header */}
      <header className="sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm pt-4 pb-2 px-4 border-b border-transparent transition-colors">
        <div className="mb-4">
          <label className="flex flex-col w-full h-12">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full shadow-sm">
              <div className="text-slate-400 dark:text-[#92afc9] flex border-none bg-white dark:bg-[#233748] items-center justify-center pl-4 rounded-l-lg">
                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>search</span>
              </div>
              <input 
                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-white dark:bg-[#233748] focus:border-none h-full placeholder:text-slate-400 dark:placeholder:text-[#92afc9] px-4 pl-2 text-base font-normal leading-normal transition-all" 
                placeholder="Search topics..." 
              />
            </div>
          </label>
        </div>
        <div className="w-full bg-slate-200/50 dark:bg-slate-800/50 p-1 rounded-lg flex mb-2 relative">
          <div className="w-1/2 flex justify-center">
            <button className="w-full py-1.5 px-3 rounded-md bg-white dark:bg-[#233748] text-slate-900 dark:text-white shadow-sm font-semibold text-sm transition-all text-center">
              My Insights
            </button>
          </div>
          <div className="w-1/2 flex justify-center">
            <button onClick={() => navigate('/egg')} className="w-full py-1.5 px-3 rounded-md text-slate-500 dark:text-slate-400 font-medium text-sm hover:text-slate-700 dark:hover:text-slate-200 transition-all text-center">
              Daily Egg
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 p-4 flex flex-col gap-5 pb-32 overflow-y-auto no-scrollbar">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">Recent Updates</h2>
          <button className="text-primary text-sm font-semibold">View All</button>
        </div>

        {/* Card 1: Design Systems */}
        <div className="group flex flex-col gap-0 rounded-xl bg-card-light dark:bg-card-dark shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden active:scale-[0.99] transition-all duration-200 cursor-pointer">
          <div className="h-24 w-full bg-gradient-to-r from-blue-600 to-indigo-600 relative">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="absolute bottom-3 left-4">
              <p className="text-white/80 text-xs font-semibold uppercase tracking-wider mb-0.5">Topic</p>
              <h3 className="text-white text-xl font-extrabold leading-tight">Design Systems</h3>
            </div>
            <span className="material-symbols-outlined absolute top-3 right-3 text-white/50">palette</span>
          </div>
          <div className="p-5 flex flex-col gap-4">
            <div>
              <p className="text-slate-500 dark:text-[#92afc9] text-sm font-medium leading-normal uppercase tracking-wide mb-1">Last 7 Days</p>
              <p className="text-slate-700 dark:text-slate-300 text-sm font-normal leading-relaxed">
                Refining the color palette and typography scale over the past week to ensure better accessibility across components.
              </p>
            </div>
            <div className="relative pl-4 py-1 border-l-4 border-primary bg-primary/5 dark:bg-primary/10 rounded-r-lg">
              <p className="text-slate-800 dark:text-slate-100 text-base font-semibold italic leading-snug">
                "Consistency builds trust more than creativity does."
              </p>
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-700/50">
              <span className="material-symbols-outlined text-slate-400 text-[16px]">schedule</span>
              <p className="text-slate-400 text-xs font-medium">Updated 2h ago</p>
            </div>
          </div>
        </div>

        {/* Card 2: Startup Ideas */}
        <div className="group flex flex-col gap-0 rounded-xl bg-card-light dark:bg-card-dark shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden active:scale-[0.99] transition-all duration-200 cursor-pointer">
          <div className="h-24 w-full bg-gradient-to-r from-emerald-500 to-teal-700 relative">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="absolute bottom-3 left-4">
              <p className="text-white/80 text-xs font-semibold uppercase tracking-wider mb-0.5">Topic</p>
              <h3 className="text-white text-xl font-extrabold leading-tight">Startup Ideas</h3>
            </div>
            <span className="material-symbols-outlined absolute top-3 right-3 text-white/50">lightbulb</span>
          </div>
          <div className="p-5 flex flex-col gap-4">
            <div>
              <p className="text-slate-500 dark:text-[#92afc9] text-sm font-medium leading-normal uppercase tracking-wide mb-1">Last 7 Days</p>
              <p className="text-slate-700 dark:text-slate-300 text-sm font-normal leading-relaxed">
                Captured 3 new market gaps regarding AI tools specifically for legal assistants and paralegals.
              </p>
            </div>
            <div className="relative pl-4 py-1 border-l-4 border-emerald-500 bg-emerald-500/5 dark:bg-emerald-500/10 rounded-r-lg">
              <p className="text-slate-800 dark:text-slate-100 text-base font-semibold italic leading-snug">
                "Niche vertical AI is the next horizontal SaaS."
              </p>
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-700/50">
              <span className="material-symbols-outlined text-slate-400 text-[16px]">schedule</span>
              <p className="text-slate-400 text-xs font-medium">Updated yesterday</p>
            </div>
          </div>
        </div>

        {/* Card 3: Philosophy - Links to TopicDetail */}
        <div onClick={() => navigate('/topic/1')} className="group flex flex-col gap-0 rounded-xl bg-card-light dark:bg-card-dark shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden active:scale-[0.99] transition-all duration-200 cursor-pointer">
          <div className="h-24 w-full bg-slate-800 dark:bg-slate-700 relative">
            <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
            <div className="absolute bottom-3 left-4">
              <p className="text-white/80 text-xs font-semibold uppercase tracking-wider mb-0.5">Topic</p>
              <h3 className="text-white text-xl font-extrabold leading-tight">Philosophy</h3>
            </div>
            <span className="material-symbols-outlined absolute top-3 right-3 text-white/50">psychology</span>
          </div>
          <div className="p-5 flex flex-col gap-4">
            <div>
              <p className="text-slate-500 dark:text-[#92afc9] text-sm font-medium leading-normal uppercase tracking-wide mb-1">Last 7 Days</p>
              <p className="text-slate-700 dark:text-slate-300 text-sm font-normal leading-relaxed">
                Reading through Stoic principles and trying to apply the dichotomy of control to daily work stress.
              </p>
            </div>
            <div className="relative pl-4 py-1 border-l-4 border-purple-500 bg-purple-500/5 dark:bg-purple-500/10 rounded-r-lg">
              <p className="text-slate-800 dark:text-slate-100 text-base font-semibold italic leading-snug">
                "Suffering arises from trying to control what is already out of your hands."
              </p>
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-700/50">
              <span className="material-symbols-outlined text-slate-400 text-[16px]">schedule</span>
              <p className="text-slate-400 text-xs font-medium">Updated 3 days ago</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Library;