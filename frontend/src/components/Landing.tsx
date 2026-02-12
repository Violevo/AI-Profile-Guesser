export function Landing({ onStart }: { onStart: () => void }) {
    return (
        <div className="flex flex-col items-center justify-center h-screen w-full max-w-4xl mx-auto text-center px-4 animate-fade-in-down overflow-hidden">
            <div className="flex-1 flex flex-col justify-center w-full">
                <div className="mb-10">
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4">
                        AI or Real?
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-lg mx-auto font-light leading-relaxed">
                        Test your intuition. How many AI generated LinkedIn profiles can you spot in a row?
                    </p>
                </div>

                {/* Minimal Mode Selection */}
                <div className="w-full max-w-2xl mx-auto mb-8">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Select Game Mode</p>

                    <div className="flex items-center justify-center gap-3 md:gap-4">
                        {/* Time Attack (Locked) */}
                        <div className="flex-1 max-w-[140px] py-3 rounded-lg border border-gray-200 bg-gray-50 flex flex-col items-center justify-center opacity-60 cursor-not-allowed select-none">
                            <span className="text-sm font-bold text-gray-400 mb-1">Time Attack</span>
                            <div className="flex items-center gap-1 text-[10px] text-gray-400 font-medium bg-gray-200 px-1.5 py-0.5 rounded">
                                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                LOCKED
                            </div>
                        </div>

                        {/* Endless (Active) */}
                        <div className="flex-1 max-w-[160px] py-4 rounded-xl border-2 border-black bg-white flex flex-col items-center justify-center shadow-lg transform scale-105 z-10 cursor-default relative">
                            <span className="text-base font-black text-black leading-none mb-1">ENDLESS</span>
                            <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full tracking-wide">
                                HIGHSCORE: 0
                            </span>
                        </div>

                        {/* Versus (Locked) */}
                        <div className="flex-1 max-w-[140px] py-3 rounded-lg border border-gray-200 bg-gray-50 flex flex-col items-center justify-center opacity-60 cursor-not-allowed select-none">
                            <span className="text-sm font-bold text-gray-400 mb-1">Versus</span>
                            <div className="flex items-center gap-1 text-[10px] text-gray-400 font-medium bg-gray-200 px-1.5 py-0.5 rounded">
                                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                LOCKED
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mb-4">
                    <button
                        onClick={onStart}
                        className="bg-black text-white hover:bg-gray-800 text-lg px-20 py-4 rounded-xl font-bold transition-all transform hover:scale-105 shadow-xl"
                    >
                        Start Playing
                    </button>
                    <p className="mt-4 text-gray-400 text-xs font-medium">
                        No signup required • 100% Free
                    </p>
                </div>
            </div>

            {/* Footer Stats */}
            <div className="flex-none pb-12 w-full flex justify-center gap-16 text-gray-400 text-xs uppercase tracking-widest border-t border-gray-100 pt-8 mx-auto max-w-md">
                <div className="text-center">
                    <strong className="block text-gray-900 text-2xl mb-1 font-mono">1,550</strong>
                    Profiles
                </div>
                <div className="text-center">
                    <strong className="block text-gray-900 text-2xl mb-1 font-mono">27K+</strong>
                    Guesses
                </div>
            </div>
        </div>
    )
}
