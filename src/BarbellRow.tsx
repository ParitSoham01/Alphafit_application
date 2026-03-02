import { useNavigate } from 'react-router-dom';

export default function BarbellRowScreen() {
    const navigate = useNavigate();

    return (
        <div className="bg-background-dark font-display text-slate-100 overflow-hidden h-screen flex flex-col">
            <header className="flex items-center p-4 justify-between border-b border-white/5 bg-background-dark/80 backdrop-blur-md sticky top-0 z-50">
                <div
                    onClick={() => navigate('/')}
                    className="text-slate-100 flex size-10 shrink-0 items-center justify-center cursor-pointer"
                >
                    <span className="material-symbols-outlined">arrow_back</span>
                </div>
                <div className="flex flex-col items-center">
                    <h1 className="text-slate-100 text-sm font-bold leading-tight tracking-tight uppercase">Barbell Rows</h1>
                    <span className="text-[10px] text-accent-blue/80 font-medium tracking-[0.2em] uppercase">Explosive Pull</span>
                </div>
                <div className="flex size-10 items-center justify-end">
                    <span className="material-symbols-outlined text-slate-100">info</span>
                </div>
            </header>

            <div className="flex gap-2 p-4 bg-background-dark">
                <div className="flex flex-1 flex-col gap-1 rounded-lg p-4 bg-card-dark border border-white/5">
                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Set</p>
                    <p className="text-white text-2xl font-extrabold leading-none">03<span className="text-slate-500 text-lg font-normal">/05</span></p>
                </div>
                <div className="flex flex-1 flex-col gap-1 rounded-lg p-4 bg-card-dark border border-white/5">
                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Rep</p>
                    <p className="text-white text-2xl font-extrabold leading-none">08<span className="text-slate-500 text-lg font-normal">/12</span></p>
                </div>
            </div>

            <main className="flex-1 relative flex flex-col overflow-hidden">
                <div className="absolute inset-0 bg-slate-900 overflow-hidden rounded-t-[2rem]">
                    <div
                        className="w-full h-full relative"
                        style={{
                            backgroundImage: 'url("https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800")',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }}
                    >
                        <div className="absolute inset-0 bg-black/40"></div>

                        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 600">
                            <g className="skeleton-layer">
                                <line className="skeleton-line" x1="200" x2="200" y1="150" y2="300"></line>
                                <line className="skeleton-line" x1="200" x2="140" y1="170" y2="180"></line>
                                <line className="skeleton-line" x1="200" x2="260" y1="170" y2="180"></line>
                                <line className="skeleton-line" x1="140" x2="130" y1="180" y2="260"></line>
                                <line className="skeleton-line" x1="260" x2="270" y1="180" y2="260"></line>
                                <line className="skeleton-line" x1="200" x2="160" y1="300" y2="450"></line>
                                <line className="skeleton-line" x1="200" x2="240" y1="300" y2="450"></line>
                                <circle className="skeleton-joint" cx="200" cy="150" r="4"></circle>
                                <circle className="skeleton-joint" cx="200" cy="170" r="4"></circle>
                                <circle className="skeleton-joint" cx="140" cy="180" r="4"></circle>
                                <circle className="skeleton-joint" cx="260" cy="180" r="4"></circle>
                                <circle className="skeleton-joint" cx="130" cy="260" r="4"></circle>
                                <circle className="skeleton-joint" cx="270" cy="260" r="4"></circle>
                                <circle className="skeleton-joint" cx="200" cy="300" r="4"></circle>
                            </g>
                            <path d="M190,300 Q150,280 140,180" fill="none" stroke="#22c55e" strokeDasharray="4 2" strokeWidth="2"></path>
                            <text className="drop-shadow-sm" fill="#22c55e" fontSize="12" fontWeight="bold" x="145" y="270">15°</text>
                        </svg>

                        <div className="absolute top-4 left-4 flex flex-col gap-3">
                            <div className="glass-panel rounded-lg p-2 flex items-center gap-3">
                                <div className="flex flex-col">
                                    <span className="text-[9px] uppercase tracking-tighter text-slate-400">Back Angle</span>
                                    <span className="text-sm font-bold text-green-400">15° (Optimal)</span>
                                </div>
                            </div>
                            <div className="glass-panel rounded-lg p-2 flex items-center gap-3 border-l-2 border-l-accent-blue">
                                <div className="flex flex-col">
                                    <span className="text-[9px] uppercase tracking-tighter text-slate-400">Scapular Retraction</span>
                                    <span className="text-sm font-bold text-white uppercase">92%</span>
                                </div>
                            </div>
                        </div>

                        <div className="absolute top-4 right-4 glass-panel rounded-lg p-3 text-center min-w-[100px]">
                            <span className="text-[9px] uppercase tracking-widest text-slate-400 block mb-1 font-bold">Velocity</span>
                            <span className="text-xl font-black text-white italic">0.85 <span className="text-[10px] not-italic font-medium text-slate-400">m/s</span></span>
                            <div className="w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                                <div className="h-full bg-accent-blue w-[85%]"></div>
                            </div>
                        </div>

                        <div className="absolute bottom-28 inset-x-4">
                            <div className="glass-panel rounded-xl p-4 flex flex-col gap-2 border-l-4 border-l-accent-blue">
                                <div className="flex items-center gap-2 text-accent-blue mb-1">
                                    <span className="material-symbols-outlined text-sm">psychology</span>
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Live Feedback</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-start gap-2">
                                        <span className="material-symbols-outlined text-green-400 text-xs mt-0.5">check_circle</span>
                                        <p className="text-xs text-slate-200">Maintain lat engagement</p>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="material-symbols-outlined text-yellow-500 text-xs mt-0.5">warning</span>
                                        <p className="text-xs text-slate-200">Avoid torso swing</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-0 w-full bg-background-dark px-4 pb-8 pt-4 border-t border-white/5">
                    <div className="flex gap-3">
                        <button className="flex-1 h-12 rounded-xl bg-card-dark text-slate-400 font-bold text-sm uppercase flex items-center justify-center gap-2 border border-white/5">
                            <span className="material-symbols-outlined text-sm">chevron_left</span>
                            Prev
                        </button>
                        <button className="flex-[2] h-12 rounded-xl bg-primary text-white font-black text-sm uppercase flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                            <span className="material-symbols-outlined text-lg">add_task</span>
                            Log Set
                        </button>
                        <button className="flex-1 h-12 rounded-xl bg-card-dark text-slate-400 font-bold text-sm uppercase flex items-center justify-center gap-2 border border-white/5">
                            Next
                            <span className="material-symbols-outlined text-sm">chevron_right</span>
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}
