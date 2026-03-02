import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ThoracicRotationsAiFeedback() {
  const navigate = useNavigate();
  return (
    <div className="bg-background-dark font-display text-slate-100 overflow-x-hidden min-h-screen pb-20">
      <div 
        onClick={() => navigate('/')} 
        className="absolute top-4 left-4 z-50 bg-black/50 p-2 rounded-full cursor-pointer text-white flex items-center justify-center size-10"
      >
        <span className="material-symbols-outlined">arrow_back</span>
      </div>
      <div dangerouslySetInnerHTML={{ __html: `

<header className="flex items-center bg-background-light dark:bg-background-dark p-4 border-b border-slate-200 dark:border-slate-800">
<div className="text-slate-900 dark:text-slate-100 flex size-10 shrink-0 items-center justify-center cursor-pointer">
<span className="material-symbols-outlined">arrow_back</span>
</div>
<div className="flex-1 text-center">
<h1 className="text-lg font-bold tracking-tight">Thoracic Rotations - AI Analysis</h1>
<p className="text-[10px] uppercase tracking-widest text-primary font-semibold">Alpha Fit Pro</p>
</div>
<div className="flex size-10 items-center justify-end">
<button className="text-slate-900 dark:text-slate-100">
<span className="material-symbols-outlined">info</span>
</button>
</div>
</header>

<main className="flex-1 relative flex flex-col overflow-hidden bg-black">

<div className="absolute inset-0 z-0">
<img alt="Person performing quadruped thoracic rotation on a yoga mat" className="w-full h-full object-cover opacity-60" data-alt="Person performing quadruped thoracic rotation on a yoga mat" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCR6JrrJZ_P5-Nw0G87nqEKdDP2JeLXky3Oljwwrcv0l2WnG6VU7uRGeYjoNBIzHCa-LpRyTkGeVurO9Xj_RAbpbim2kKT9vPubj61Ur31Zn_9AD5pRYjA8MongkyMW1Hd9z9mXgzW0tXGSVRCbA0u3wk-3W6F43wUO_BNdbTNbJbCfjBXYHUKttJXFlMTdBHa_R1eNSHFNF6_BlgdCVh1wFGQ9f1zx0qTNmJb8g8VgM8im7Fa4oE2qm3_RIW7G07rPVOSXydpywOOl"/>

<svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 600">

<line className="skeleton-line" x1="200" x2="200" y1="280" y2="400"></line> 
<line className="skeleton-line" x1="140" x2="260" y1="300" y2="280"></line> 
<line className="skeleton-line" x1="150" x2="250" y1="420" y2="420"></line> 

<line className="skeleton-line" x1="260" x2="320" y1="280" y2="180"></line> 
<line className="skeleton-line" x1="320" x2="360" y1="180" y2="100"></line> 

<line className="skeleton-line" x1="140" x2="130" y1="300" y2="450"></line>

<circle className="skeleton-joint" cx="200" cy="280" r="3"></circle>
<circle className="skeleton-joint" cx="260" cy="280" r="4"></circle>
<circle className="skeleton-joint" cx="140" cy="300" r="3"></circle>
<circle className="skeleton-joint" cx="320" cy="180" r="3"></circle>
<circle className="skeleton-joint" cx="360" cy="100" r="3"></circle>
<circle className="skeleton-joint" cx="200" cy="400" r="3"></circle>
</svg>
</div>

<div className="relative z-10 p-4 flex flex-col gap-3">
<div className="flex gap-2">
<div className="flex-1 glass-panel rounded-xl p-3 border-l-4 border-primary">
<p className="text-[10px] uppercase font-bold text-slate-400">Rotation Angle</p>
<div className="flex items-baseline gap-1">
<span className="text-2xl font-black text-white">45°</span>
<span className="text-[10px] text-green-400 font-bold">▲ 4°</span>
</div>
</div>
<div className="flex-1 glass-panel rounded-xl p-3">
<p className="text-[10px] uppercase font-bold text-slate-400">Mid-Back Ext.</p>
<div className="flex items-baseline gap-1">
<span className="text-2xl font-black text-white">HIGH</span>
<span className="material-symbols-outlined text-primary text-sm">check_circle</span>
</div>
</div>
<div className="flex-1 glass-panel rounded-xl p-3">
<p className="text-[10px] uppercase font-bold text-slate-400">Stability</p>
<div className="flex items-baseline gap-1">
<span className="text-2xl font-black text-white">94%</span>
</div>
</div>
</div>
</div>

<div className="mt-auto relative z-10 p-6">
<div className="glass-panel rounded-2xl p-6 shadow-2xl flex items-center gap-4 border-primary/30">
<div className="size-12 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(43,108,238,0.5)]">
<span className="material-symbols-outlined text-white">psychology</span>
</div>
<div className="flex-1">
<p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Live Coaching</p>
<h3 className="text-xl font-bold text-white tracking-tight">Rotate from mid-back</h3>
</div>
<div className="size-2 bg-red-500 rounded-full animate-pulse"></div>
</div>
</div>
</main>

<footer className="bg-background-light dark:bg-background-dark border-t border-slate-200 dark:border-slate-800">

<div className="px-6 py-4">
<div className="flex justify-between items-center mb-2">
<span className="text-xs font-bold text-slate-500">SESSION PROGRESS</span>
<span className="text-xs font-mono font-bold text-slate-100">02:36 / 04:00</span>
</div>
<div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
<div className="bg-primary h-full w-[65%] rounded-full shadow-[0_0_8px_rgba(43,108,238,0.4)]"></div>
</div>
</div>

<div className="flex items-center justify-between px-8 pb-8 pt-2">
<button className="flex flex-col items-center gap-1 text-slate-400 hover:text-white transition-colors">
<span className="material-symbols-outlined text-3xl">skip_previous</span>
</button>
<button className="size-16 rounded-full bg-primary flex items-center justify-center text-white shadow-xl hover:scale-105 active:scale-95 transition-all">
<span className="material-symbols-outlined text-4xl" >pause</span>
</button>
<button className="flex flex-col items-center gap-1 text-slate-400 hover:text-white transition-colors">
<span className="material-symbols-outlined text-3xl">skip_next</span>
</button>
</div>
</footer>
` }} />
    </div>
  );
}
