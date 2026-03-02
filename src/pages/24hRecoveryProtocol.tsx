import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function 24hRecoveryProtocol() {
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
<div className="relative flex min-h-screen w-full flex-col max-w-md mx-auto bg-background-light dark:bg-background-dark overflow-x-hidden border-x border-slate-200 dark:border-slate-800">

<header className="flex items-center p-6 justify-between bg-background-light dark:bg-background-dark sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-slate-900 dark:text-slate-100 cursor-pointer">arrow_back</span>
<div>
<h1 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight uppercase">ALPHA FIT</h1>
</div>
</div>
<button className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
<span className="material-symbols-outlined text-slate-900 dark:text-slate-100">person</span>
</button>
</header>
<main className="flex-1 pb-24">

<section className="px-6 pt-6">
<div className="flex flex-col gap-1 mb-6">
<h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">24H Recovery Protocol</h2>
<p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Hypertrophy &amp; Power - Phase 2</p>
</div>

<div className="bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl p-6 mb-6">
<div className="flex justify-between items-start">
<div>
<p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Readiness Status</p>
<div className="flex items-baseline gap-2">
<span className="text-5xl font-bold text-slate-900 dark:text-slate-100 tracking-tighter">88</span>
<span className="text-slate-400 dark:text-slate-500 text-xl font-medium">/100</span>
</div>
</div>
<div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full">
<span className="material-symbols-outlined text-sm font-bold">trending_flat</span>
<span className="text-xs font-bold uppercase tracking-wide">Steady</span>
</div>
</div>

<div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200 dark:border-slate-800 pt-4">
<div>
<p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold mb-0.5">HRV Baseline</p>
<p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Stable</p>
</div>
<div>
<p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold mb-0.5">Systemic Fatigue</p>
<p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Moderate-High</p>
</div>
</div>
</div>
</section>

<section className="px-6 mb-8">
<h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-4">Recovery Timeline</h3>
<div className="space-y-4">

<div className="relative flex gap-4">
<div className="flex flex-col items-center">
<div className="size-6 rounded-full bg-emerald-500 flex items-center justify-center z-10">
<span className="material-symbols-outlined text-white text-[16px]">check</span>
</div>
<div className="w-px h-full bg-slate-200 dark:bg-slate-800 absolute top-6 left-3"></div>
</div>
<div className="pb-4">
<p className="text-slate-400 dark:text-slate-500 text-[10px] font-bold uppercase">0-2h</p>
<p className="text-slate-900 dark:text-slate-300 font-medium">Post-Workout Refuel</p>
</div>
</div>

<div className="relative flex gap-4">
<div className="flex flex-col items-center">
<div className="size-6 rounded-full border-2 border-primary bg-primary/20 flex items-center justify-center z-10">
<div className="size-2 rounded-full bg-primary animate-pulse"></div>
</div>
<div className="w-px h-full bg-slate-200 dark:bg-slate-800 absolute top-6 left-3"></div>
</div>
<div className="pb-4">
<p className="text-primary text-[10px] font-bold uppercase">4-8h • Active</p>
<p className="text-slate-900 dark:text-slate-100 font-bold">Metabolic Window</p>
</div>
</div>

<div className="relative flex gap-4">
<div className="flex flex-col items-center">
<div className="size-6 rounded-full border border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark z-10"></div>
<div className="w-px h-full bg-slate-200 dark:bg-slate-800 absolute top-6 left-3"></div>
</div>
<div className="pb-4">
<p className="text-slate-400 dark:text-slate-500 text-[10px] font-bold uppercase">10-18h</p>
<p className="text-slate-900 dark:text-slate-400 font-medium">CNS Deep Sleep <span className="text-slate-500 text-xs ml-1">(8.5h Target)</span></p>
</div>
</div>

<div className="relative flex gap-4">
<div className="flex flex-col items-center">
<div className="size-6 rounded-full border border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark z-10"></div>
</div>
<div className="pb-2">
<p className="text-slate-400 dark:text-slate-500 text-[10px] font-bold uppercase">20-24h</p>
<p className="text-slate-900 dark:text-slate-400 font-medium">Active Mobility <span className="text-slate-500 text-xs ml-1">(15m Prescribed)</span></p>
</div>
</div>
</div>
</section>

<section className="px-6 grid grid-cols-2 gap-4">

<div className="bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col justify-between">
<div>
<div className="flex items-center gap-2 mb-2 text-primary">
<span className="material-symbols-outlined text-lg">water_drop</span>
<p className="text-[10px] font-bold uppercase tracking-wider">Hydration</p>
</div>
<p className="text-2xl font-bold text-slate-900 dark:text-slate-100">4.2L</p>
<p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Recalibrated Target</p>
</div>
<div className="mt-4 flex gap-2">
<div className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 uppercase">Mg+</div>
<div className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 uppercase">K+</div>
<div className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 uppercase">Na+</div>
</div>
</div>

<div className="bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
<div className="flex items-center gap-2 mb-2 text-slate-500">
<span className="material-symbols-outlined text-lg">accessibility_new</span>
<p className="text-[10px] font-bold uppercase tracking-wider">Strain Areas</p>
</div>
<div className="flex justify-center relative py-2">

<div className="w-16 h-28 bg-slate-300 dark:bg-slate-800 rounded-full relative overflow-hidden">

<div className="absolute top-4 left-0 right-0 h-4 bg-primary/40 muscle-highlight" title="Delts"></div>
<div className="absolute top-10 left-2 right-2 h-8 bg-primary/40 muscle-highlight" title="Back"></div>
<div className="absolute bottom-4 left-1 right-1 h-6 bg-primary/40 muscle-highlight" title="Quads"></div>
</div>
<div className="absolute inset-0 flex flex-col justify-between text-[8px] font-bold uppercase pl-20 w-full pointer-events-none">
<span className="text-primary mt-4">Delts</span>
<span className="text-primary mb-6">Back</span>
<span className="text-primary mb-4">Quads</span>
</div>
</div>
</div>
</section>
</main>

<nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto flex gap-2 border-t border-slate-200 dark:border-slate-800 bg-background-light dark:bg-slate-950 px-4 pb-6 pt-2 z-20">
<a className="flex flex-1 flex-col items-center justify-end gap-1 text-primary" href="#">
<span className="material-symbols-outlined" >timer</span>
<p className="text-xs font-semibold leading-normal tracking-[0.015em]">Protocol</p>
</a>
<a className="flex flex-1 flex-col items-center justify-end gap-1 text-slate-400 dark:text-slate-500" href="#">
<span className="material-symbols-outlined">bolt</span>
<p className="text-xs font-medium leading-normal tracking-[0.015em]">Training</p>
</a>
<a className="flex flex-1 flex-col items-center justify-end gap-1 text-slate-400 dark:text-slate-500" href="#">
<span className="material-symbols-outlined">eco</span>
<p className="text-xs font-medium leading-normal tracking-[0.015em]">Nutrition</p>
</a>
<a className="flex flex-1 flex-col items-center justify-end gap-1 text-slate-400 dark:text-slate-500" href="#">
<span className="material-symbols-outlined">bar_chart</span>
<p className="text-xs font-medium leading-normal tracking-[0.015em]">Data</p>
</a>
</nav>
</div>
` }} />
    </div>
  );
}
