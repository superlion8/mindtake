import React from 'react';
import { useNavigate } from 'react-router-dom';

const DailyEgg: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="absolute inset-0 z-50 flex h-full w-full flex-col overflow-hidden text-slate-900 dark:text-white">
      {/* Blurred Background */}
      <div className="absolute inset-0 z-0">
        <div 
          className="h-full w-full bg-cover bg-center opacity-30 blur-sm dark:opacity-20" 
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop")' }}
        ></div>
        <div 
            className="absolute inset-0 bg-background-light/60 dark:bg-background-dark/80 backdrop-blur-sm cursor-pointer"
            onClick={() => navigate(-1)}
        ></div>
      </div>

      {/* Main Modal Card */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-end sm:justify-center p-0 sm:p-4 pointer-events-none">
        <div className="relative flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl bg-[#ffffff] shadow-2xl ring-1 ring-black/5 dark:bg-[#16202a] dark:ring-white/10 sm:rounded-3xl pointer-events-auto animate-slide-up">
            
            {/* Glow Gradient */}
            <div className="pointer-events-none absolute left-0 right-0 top-0 h-40 bg-gradient-to-b from-primary/10 to-transparent"></div>
            
            {/* Handle */}
            <div className="flex w-full shrink-0 flex-col items-center pt-3 pb-1" onClick={() => navigate(-1)}>
                <div className="h-1.5 w-12 rounded-full bg-slate-200 dark:bg-slate-700"></div>
            </div>

            <div className="no-scrollbar flex flex-1 flex-col overflow-y-auto px-6 pb-6 pt-2">
                {/* Badge */}
                <div className="mb-5 flex flex-wrap gap-3">
                    <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-blue-50 pl-4 pr-4 dark:bg-[#233748]">
                        <span className="material-symbols-outlined text-lg text-primary icon-filled">egg_alt</span>
                        <p className="text-sm font-bold leading-normal text-primary dark:text-white">Daily Insight • Oct 24</p>
                    </div>
                </div>

                {/* Content */}
                <h1 className="mb-4 text-left text-[32px] font-serif font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
                    The Zeigarnik Effect
                </h1>
                <div className="mb-8">
                    <p className="pb-3 text-base font-normal leading-relaxed text-slate-600 dark:text-gray-300">
                        Russian psychologist Bluma Zeigarnik discovered that waiters remembered orders only as long as the order was in the process of being served. 
                    </p>
                    <p className="text-base font-normal leading-relaxed text-slate-600 dark:text-gray-300">
                        Incomplete tasks occupy our mental RAM, often causing anxiety or distraction until they are resolved. This psychological tension pushes us to seek closure, which can be harnessed to boost productivity.
                    </p>
                </div>

                {/* Relevance Card */}
                <div className="mb-8 rounded-xl bg-slate-50 p-4 ring-1 ring-black/5 dark:bg-[#1e2933] dark:ring-white/5">
                    <div className="flex items-stretch justify-between gap-4">
                        <div className="flex flex-[2_2_0px] flex-col justify-center gap-1">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-[20px] text-primary">psychology_alt</span>
                                <p className="text-base font-bold leading-tight text-slate-900 dark:text-white">Why it matters</p>
                            </div>
                            <p className="mt-1 text-sm font-normal leading-normal text-slate-500 dark:text-[#92afc9]">
                                You mentioned feeling 'scattered' yesterday. This suggests closing open loops might help restore your focus.
                            </p>
                        </div>
                        <div 
                            className="aspect-square w-24 flex-1 rounded-lg bg-cover bg-center bg-no-repeat" 
                            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=2574&auto=format&fit=crop")' }}
                        ></div>
                    </div>
                </div>

                <div className="flex-1"></div>

                {/* Buttons */}
                <div className="mt-4 flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-3">
                        <button className="flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-100 transition-colors active:scale-95 dark:bg-[#233748]">
                            <span className="material-symbols-outlined text-[20px] text-slate-700 dark:text-white">menu_book</span>
                            <span className="text-sm font-semibold text-slate-700 dark:text-white">Tell me more</span>
                        </button>
                        <button className="flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-100 transition-colors active:scale-95 dark:bg-[#233748]">
                            <span className="material-symbols-outlined text-[20px] text-slate-700 dark:text-white">tips_and_updates</span>
                            <span className="text-sm font-semibold text-slate-700 dark:text-white">How to apply?</span>
                        </button>
                    </div>
                    <button className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-primary shadow-lg shadow-primary/25 transition-all active:scale-95 active:shadow-sm">
                        <span className="material-symbols-outlined text-white icon-filled">bookmark</span>
                        <span className="text-base font-bold text-white">Save to My Library</span>
                    </button>
                </div>

                <div className="mt-6 flex justify-center pb-2">
                    <a className="text-xs italic text-slate-400 decoration-slate-600 underline-offset-2 hover:underline dark:text-slate-500" href="#">
                        Source: "On Finished and Unfinished Tasks", 1927
                    </a>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default DailyEgg;