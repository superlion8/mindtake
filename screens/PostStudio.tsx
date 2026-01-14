import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PostStudio: React.FC = () => {
  const navigate = useNavigate();
  const [tone, setTone] = useState(50);
  const [platform, setPlatform] = useState('Twitter');
  const [selectedTemplate, setSelectedTemplate] = useState('The Hook');

  return (
    <div className="flex flex-col h-full bg-white dark:bg-background-dark text-slate-900 dark:text-white pb-24 overflow-y-auto no-scrollbar font-display">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-white/90 dark:bg-background-dark/90 backdrop-blur-sm">
         <button 
          onClick={() => navigate(-1)}
          className="flex items-center justify-center size-10 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors text-slate-900 dark:text-white"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">Post Studio</h1>
        <button className="flex items-center justify-center size-10 -mr-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">more_horiz</span>
        </button>
      </header>

      <main className="flex-1 px-5 flex flex-col gap-8 pb-32">
        
        {/* Original Insight Card */}
        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark shadow-sm">
            <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-primary icon-filled text-[20px]">lightbulb</span>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Original Insight</span>
            </div>
            <p className="text-base font-medium leading-relaxed italic text-slate-800 dark:text-slate-200">
                "AI will commoditize mediocrity but amplify expertise. The gap between 'good enough' and 'great' is where the new value lies."
            </p>
        </div>

        {/* Select Template */}
        <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Select Template</h2>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                {/* Template 1: The Hook */}
                <div 
                    onClick={() => setSelectedTemplate('The Hook')}
                    className="flex flex-col gap-2 shrink-0 w-32 cursor-pointer group"
                >
                    <div className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${selectedTemplate === 'The Hook' ? 'border-primary shadow-lg shadow-primary/20' : 'border-transparent'}`}>
                         <div className="absolute inset-0 bg-[#e0e7ff] dark:bg-slate-800 flex items-center justify-center">
                            {/* Visual representation of 'The Hook' document */}
                             <div className="w-16 h-20 bg-white shadow-sm flex flex-col p-1.5 gap-1">
                                <div className="h-2 w-full bg-slate-200 rounded-sm"></div>
                                <div className="h-1 w-full bg-slate-100 rounded-sm mt-1"></div>
                                <div className="h-1 w-3/4 bg-slate-100 rounded-sm"></div>
                                <div className="h-1 w-full bg-slate-100 rounded-sm"></div>
                                <div className="h-1 w-full bg-slate-100 rounded-sm"></div>
                             </div>
                         </div>
                         {selectedTemplate === 'The Hook' && (
                             <div className="absolute bottom-2 right-2 bg-primary text-white rounded-full p-0.5 shadow-md">
                                 <span className="material-symbols-outlined text-[16px] block">check</span>
                             </div>
                         )}
                    </div>
                    <div className="px-1">
                        <p className={`text-sm font-bold leading-tight ${selectedTemplate === 'The Hook' ? 'text-primary' : 'text-slate-900 dark:text-white'}`}>The Hook</p>
                        <p className="text-xs text-slate-500 font-medium">Grab attention fast</p>
                    </div>
                </div>

                 {/* Template 2: The Story */}
                 <div 
                    onClick={() => setSelectedTemplate('The Story')}
                    className="flex flex-col gap-2 shrink-0 w-32 cursor-pointer group"
                >
                    <div className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${selectedTemplate === 'The Story' ? 'border-primary shadow-lg shadow-primary/20' : 'border-transparent'}`}>
                         <div className="absolute inset-0 bg-slate-800 flex items-center justify-center overflow-hidden">
                             <img src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop" className="w-full h-full object-cover opacity-80" alt="Story" />
                         </div>
                          {selectedTemplate === 'The Story' && (
                             <div className="absolute bottom-2 right-2 bg-primary text-white rounded-full p-0.5 shadow-md">
                                 <span className="material-symbols-outlined text-[16px] block">check</span>
                             </div>
                         )}
                    </div>
                    <div className="px-1">
                        <p className={`text-sm font-bold leading-tight ${selectedTemplate === 'The Story' ? 'text-primary' : 'text-slate-900 dark:text-white'}`}>The Story</p>
                        <p className="text-xs text-slate-500 font-medium">Narrative arc</p>
                    </div>
                </div>

                 {/* Template 3: The List */}
                 <div 
                    onClick={() => setSelectedTemplate('The List')}
                    className="flex flex-col gap-2 shrink-0 w-32 cursor-pointer group"
                >
                    <div className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${selectedTemplate === 'The List' ? 'border-primary shadow-lg shadow-primary/20' : 'border-transparent'}`}>
                         <div className="absolute inset-0 bg-slate-600 flex items-center justify-center">
                            <div className="flex flex-col gap-2 w-16">
                                <div className="h-1.5 w-full bg-white/30 rounded-full"></div>
                                <div className="h-1.5 w-full bg-white/30 rounded-full"></div>
                                <div className="h-1.5 w-full bg-white/30 rounded-full"></div>
                                <div className="h-1.5 w-3/4 bg-white/30 rounded-full"></div>
                            </div>
                         </div>
                          {selectedTemplate === 'The List' && (
                             <div className="absolute bottom-2 right-2 bg-primary text-white rounded-full p-0.5 shadow-md">
                                 <span className="material-symbols-outlined text-[16px] block">check</span>
                             </div>
                         )}
                    </div>
                    <div className="px-1">
                        <p className={`text-sm font-bold leading-tight ${selectedTemplate === 'The List' ? 'text-primary' : 'text-slate-900 dark:text-white'}`}>The List</p>
                        <p className="text-xs text-slate-500 font-medium">Digestible points</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Platform */}
        <div className="flex flex-col gap-3">
             <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Platform</h3>
             <div className="bg-slate-100 dark:bg-surface-dark p-1 rounded-xl flex">
                {['Twitter', 'Jike', 'Xiaohongshu'].map((p) => (
                    <button 
                        key={p}
                        onClick={() => setPlatform(p)}
                        className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
                            platform === p 
                            ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' 
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                        }`}
                    >
                        {p}
                    </button>
                ))}
            </div>
        </div>

        {/* Tone */}
        <div className="flex flex-col gap-4">
             <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Tone</h3>
                <span className="bg-primary/10 text-primary text-xs font-bold px-2.5 py-1 rounded-full">Balanced</span>
             </div>
             <div className="relative h-10 flex items-center px-1">
                 {/* Track Background */}
                <div className="absolute w-full h-1.5 bg-slate-200 dark:bg-surface-dark rounded-full left-0"></div>
                {/* Active Track */}
                <div className="absolute h-1.5 bg-primary rounded-full left-0" style={{ width: `${tone}%` }}></div>
                {/* Input (Invisible but functional) */}
                <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={tone}
                    onChange={(e) => setTone(parseInt(e.target.value))}
                    className="absolute w-full h-full opacity-0 cursor-pointer z-20"
                />
                {/* Custom Thumb */}
                <div 
                    className="absolute size-6 bg-white rounded-full border-[3px] border-primary shadow-md z-10 flex items-center justify-center pointer-events-none transition-all"
                    style={{ left: `calc(${tone}% - 12px)` }}
                >
                    <div className="size-1.5 bg-primary rounded-full"></div>
                </div>
                
                {/* Labels */}
                <span className="absolute left-0 -bottom-5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Sharp</span>
                <span className="absolute right-0 -bottom-5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Gentle</span>
             </div>
        </div>

        {/* Preview */}
        <div className="flex flex-col gap-3 pt-2">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Preview</h2>
                <span className="text-xs font-mono font-medium text-slate-400">142/280 chars</span>
            </div>
            <div className="w-full bg-slate-50 dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm min-h-[160px] relative">
                 <p className="text-base text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap outline-none" contentEditable>
                    AI is commoditizing mediocrity. 🤖{'\n\n'}
                    But it's amplifying true expertise.{'\n\n'}
                    The gap is widening. Average work is now free. Great work is now priceless.
                 </p>
                 <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-slate-50 dark:from-surface-dark to-transparent pointer-events-none"></div>
            </div>
        </div>

      </main>

      {/* Footer Buttons */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-t border-slate-100 dark:border-slate-800">
         <div className="flex gap-4 max-w-md mx-auto">
            <button className="flex-1 h-14 rounded-xl bg-slate-100 dark:bg-surface-dark text-slate-900 dark:text-white font-bold text-base flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors">
                <span className="material-symbols-outlined">content_copy</span>
                Copy
            </button>
            <button className="flex-[1.5] h-14 rounded-xl bg-primary text-white font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all active:scale-95">
                <span className="material-symbols-outlined icon-filled">autorenew</span>
                Regenerate
            </button>
         </div>
      </div>
    </div>
  );
};

export default PostStudio;