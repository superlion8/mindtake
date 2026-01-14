import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

const data = [
  { subject: 'TECH', A: 80, fullMark: 100 },
  { subject: 'ETHICS', A: 90, fullMark: 100 },
  { subject: 'DESIGN', A: 60, fullMark: 100 },
  { subject: 'BIZ', A: 50, fullMark: 100 },
  { subject: 'ART', A: 70, fullMark: 100 },
  { subject: 'PHIL', A: 85, fullMark: 100 },
];

const Profile: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark text-slate-900 dark:text-white pb-24 overflow-y-auto no-scrollbar">
       {/* Top App Bar */}
        <div className="sticky top-0 z-50 flex items-center bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 pb-2 justify-between border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
                <button className="text-slate-900 dark:text-white flex items-center justify-center p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined">arrow_back_ios_new</span>
                </button>
            </div>
            <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">My Profile</h2>
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <button className="text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">settings</span>
                </button>
            </div>
        </div>

        {/* Profile Header */}
        <div className="flex flex-col w-full items-center pt-6 pb-2 px-4">
            <div className="relative group">
                <div 
                    className="bg-center bg-no-repeat bg-cover rounded-full h-24 w-24 border-2 border-primary shadow-[0_0_15px_rgba(19,135,236,0.3)]" 
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop")' }}
                ></div>
                <div className="absolute bottom-0 right-0 bg-background-dark border border-slate-700 rounded-full p-1 text-primary">
                    <span className="material-symbols-outlined text-[16px] block icon-filled">verified</span>
                </div>
            </div>
            <div className="flex flex-col items-center justify-center mt-4 gap-1">
                <p className="text-2xl font-bold leading-tight tracking-tight">Jane Doe</p>
                <div className="flex items-center gap-2 bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                    <span className="material-symbols-outlined text-primary text-sm">speed</span>
                    <p className="text-primary text-sm font-bold tracking-wide uppercase">Velocity: 84/100</p>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Product Thinker • Systems Designer</p>
            </div>
        </div>

        {/* Segmented Control */}
        <div className="flex px-6 py-4 justify-center">
            <div className="flex h-9 w-full max-w-sm items-center justify-center rounded-lg bg-slate-200 dark:bg-surface-dark p-1">
                <label className="cursor-pointer h-full flex-1 flex items-center justify-center rounded-[4px] transition-all has-[:checked]:bg-white dark:has-[:checked]:bg-[#2c3b47] has-[:checked]:shadow-sm">
                    <span className="text-slate-500 dark:text-slate-400 has-[:checked]:text-slate-900 dark:has-[:checked]:text-white text-xs font-bold">30 Days</span>
                    <input className="hidden" type="radio" name="timeframe" value="30" />
                </label>
                <label className="cursor-pointer h-full flex-1 flex items-center justify-center rounded-[4px] transition-all bg-white dark:bg-[#2c3b47] shadow-sm">
                    <span className="text-slate-900 dark:text-white text-xs font-bold">90 Days</span>
                    <input className="hidden" type="radio" name="timeframe" value="90" defaultChecked />
                </label>
                <label className="cursor-pointer h-full flex-1 flex items-center justify-center rounded-[4px] transition-all has-[:checked]:bg-white dark:has-[:checked]:bg-[#2c3b47] has-[:checked]:shadow-sm">
                    <span className="text-slate-500 dark:text-slate-400 has-[:checked]:text-slate-900 dark:has-[:checked]:text-white text-xs font-bold">All Time</span>
                    <input className="hidden" type="radio" name="timeframe" value="all" />
                </label>
            </div>
        </div>

        {/* Radar Chart */}
        <div className="relative w-full px-4 py-2 flex flex-col items-center h-64">
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                    <PolarGrid gridType="polygon" stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }} />
                    <Radar
                        name="Mike"
                        dataKey="A"
                        stroke="#1387ec"
                        strokeWidth={2}
                        fill="#1387ec"
                        fillOpacity={0.3}
                    />
                </RadarChart>
            </ResponsiveContainer>
        </div>

        {/* Core Insights Header */}
        <div className="px-5 pb-3 pt-4 flex items-center justify-between">
            <h3 className="text-base font-bold leading-tight tracking-tight text-slate-900 dark:text-white">Top 5 Core Insights</h3>
            <span className="bg-green-500/10 text-green-600 dark:text-green-400 text-[10px] font-bold px-2 py-1 rounded-full border border-green-500/20 uppercase tracking-wide">Verified</span>
        </div>

        {/* Insights List */}
        <div className="flex flex-col gap-3 px-4">
             {/* Card 1 */}
             <div className="flex flex-col p-4 rounded-lg bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 shadow-sm hover:border-primary/50 transition-colors group">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-[11px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded uppercase tracking-wider">Tech Strategy</span>
                    <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 text-lg icon-filled">bookmark</span>
                </div>
                <p className="text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-200 mb-4">
                    "The commoditization of AI models will shift value back to proprietary data curation."
                </p>
                <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-700/50 pt-3">
                    <div className="flex items-center gap-3 text-xs text-slate-400 dark:text-slate-500 font-mono">
                        <div className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px] icon-filled">favorite</span> 124</div>
                        <div className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">sync</span> 42</div>
                    </div>
                    <button className="text-xs font-bold text-primary flex items-center hover:underline">
                        View Evidence <span className="material-symbols-outlined text-[14px] ml-1">arrow_forward</span>
                    </button>
                </div>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col p-4 rounded-lg bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 shadow-sm hover:border-primary/50 transition-colors group">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-[11px] font-bold text-purple-500 bg-purple-500/10 px-2 py-0.5 rounded uppercase tracking-wider">Philosophy</span>
                    <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 text-lg icon-filled">bookmark</span>
                </div>
                <p className="text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-200 mb-4">
                    "Minimalism isn't about owning less, it's about removing distraction to focus on value."
                </p>
                <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-700/50 pt-3">
                    <div className="flex items-center gap-3 text-xs text-slate-400 dark:text-slate-500 font-mono">
                        <div className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px] icon-filled">favorite</span> 89</div>
                        <div className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">sync</span> 15</div>
                    </div>
                    <button className="text-xs font-bold text-primary flex items-center hover:underline">
                        View Evidence <span className="material-symbols-outlined text-[14px] ml-1">arrow_forward</span>
                    </button>
                </div>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col p-4 rounded-lg bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 shadow-sm hover:border-primary/50 transition-colors group">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-[11px] font-bold text-orange-500 bg-orange-500/10 px-2 py-0.5 rounded uppercase tracking-wider">Social Dynamics</span>
                    <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 text-lg icon-filled">bookmark</span>
                </div>
                <p className="text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-200 mb-4">
                    "Network effects in 2024 are driven by intimacy, not reach. The era of broadcasting is ending."
                </p>
                <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-700/50 pt-3">
                    <div className="flex items-center gap-3 text-xs text-slate-400 dark:text-slate-500 font-mono">
                        <div className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px] icon-filled">favorite</span> 203</div>
                        <div className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">sync</span> 88</div>
                    </div>
                    <button className="text-xs font-bold text-primary flex items-center hover:underline">
                        View Evidence <span className="material-symbols-outlined text-[14px] ml-1">arrow_forward</span>
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Profile;