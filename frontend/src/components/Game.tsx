import { useState, useEffect, useCallback } from 'react';
import { fetchNewGame, type Profile, type GameState } from '../data/profiles';
import { Card } from './Card';
import { Result } from './Result';
import { motion, AnimatePresence } from 'framer-motion';

interface GameProps {
    onExit: () => void;
}

export function Game({ onExit }: GameProps) {
    const [gameState, setGameState] = useState<GameState | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [streak, setStreak] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);
    const [key, setKey] = useState(0);

    const loadNewGame = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchNewGame();
            setGameState(data);
            setKey(k => k + 1);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Failed to fetch profile');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadNewGame();
    }, [loadNewGame]);

    const handleGuess = (guessReal: boolean) => {
        if (!gameState) return;
        const isReal = gameState.type === "real";
        const correct = isReal === guessReal;
        setIsCorrect(correct);
        if (correct) {
            setStreak(s => s + 1);
        } else {
            setStreak(0);
        }
        setShowResult(true);
    };

    const handleNext = () => {
        setShowResult(false);
        loadNewGame();
    };

    // Create a compatible profile for the Card component
    const currentProfile: Profile | null = gameState?.profile ?? null;

    if (loading && !gameState) {
        return (
            <div className="w-full h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 font-medium">Loading profile...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="w-full h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <p className="text-red-600 font-medium mb-4">Error: {error}</p>
                    <button onClick={loadNewGame} className="px-6 py-2 bg-black text-white rounded-lg">
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full h-screen flex flex-col overflow-hidden bg-gray-50">
            {/* Top Bar */}
            <div className="flex-none px-6 py-5 flex justify-between items-center z-10 w-full max-w-7xl mx-auto">
                <button
                    onClick={onExit}
                    className="text-sm font-semibold text-gray-400 hover:text-black transition-colors flex items-center gap-2 group"
                >
                    <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                        <svg className="w-4 h-4 text-gray-500 group-hover:text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    </div>
                    Back to Homepage
                </button>

                <div className="flex items-center gap-2 text-sm font-semibold text-gray-400">
                    <span>Streak</span>
                    <div className="w-8 h-8 rounded-full bg-white border border-gray-200 text-black flex items-center justify-center font-bold shadow-sm">
                        {streak}
                    </div>
                </div>
            </div>

            {/* Main Game Area */}
            <div className="flex-grow flex flex-col items-center justify-center p-4 relative w-full max-w-7xl mx-auto">
                <div className="relative w-full flex justify-center items-center">
                    <AnimatePresence mode='wait'>
                        {currentProfile && (
                            <motion.div
                                key={key}
                                initial={{ opacity: 0, x: 50, scale: 0.95 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, x: -50, scale: 0.95 }}
                                transition={{ duration: 0.3, type: "spring", stiffness: 200, damping: 20 }}
                                className="w-full flex justify-center"
                            >
                                <Card profile={currentProfile} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Loading overlay for next profile */}
                {loading && gameState && (
                    <div className="absolute inset-0 bg-white/50 flex items-center justify-center">
                        <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
                    </div>
                )}

                {/* Controls */}
                <div className="flex-none mt-8 flex gap-6 w-full max-w-md z-10 cursor-pointer">
                    <button
                        onClick={() => handleGuess(true)}
                        disabled={showResult || loading}
                        className="group flex-1 bg-white border-2 border-black text-black hover:bg-black hover:text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        REAL
                    </button>
                    <button
                        onClick={() => handleGuess(false)}
                        disabled={showResult || loading}
                        className="group flex-1 bg-black text-white hover:bg-gray-800 py-4 rounded-xl font-bold text-lg transition-all border-2 border-transparent shadow-lg hover:shadow-xl hover:-translate-y-1 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        AI
                    </button>
                </div>
            </div>

            {/* Result Overlay */}
            {showResult && currentProfile && gameState && (
                <Result
                    isCorrect={isCorrect}
                    profile={{ ...currentProfile, isReal: gameState.type === "real" }}
                    onNext={handleNext}
                    onExit={onExit}
                />
            )}
        </div>
    );
}
