import { motion, AnimatePresence } from 'framer-motion';
import { type Profile } from '../data/profiles';

interface ResultProfile extends Profile {
    isReal: boolean;
}

interface ResultProps {
    isCorrect: boolean;
    profile: ResultProfile;
    onNext: () => void;
    onExit: () => void;
}

export function Result({ isCorrect, profile, onNext, onExit }: ResultProps) {
    return (
        <AnimatePresence>
            <motion.div
                className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-md z-50 p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
            >
                <motion.div
                    className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl text-center border border-gray-100"
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ type: "spring", duration: 0.5 }}
                >
                    {/* Icon */}
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${isCorrect ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                        {isCorrect ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        )}
                    </div>

                    <h2 className="text-3xl font-bold mb-2">
                        {isCorrect ? 'Correct!' : 'Wrong!'}
                    </h2>

                    <div className="text-lg text-gray-700 mb-6 leading-relaxed">
                        The profile was <strong>{profile.isReal ? 'REAL' : 'AI GENERATED'}</strong>.
                    </div>

                    {/* Feedback Metadata */}
                    <div className="bg-gray-50 rounded-lg p-4 mb-8 text-left text-sm border border-gray-100">
                        {profile.isReal ? (
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-gray-500">Source</span>
                                    <span className="font-semibold">LinkedIn</span>
                                </div>
                                <p className="text-xs text-gray-400 mt-2 text-center italic">
                                    "This is a real person's public profile."
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-gray-500">Model</span>
                                    <span className="font-semibold">GPT-4o</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-500">Face</span>
                                    <span className="font-semibold">thispersondoesnotexist.com</span>
                                </div>
                                <p className="text-xs text-gray-400 mt-2 text-center italic">
                                    "This person does not exist."
                                </p>
                            </div>
                        )}
                    </div>

                    {isCorrect ? (
                        <button
                            onClick={onNext}
                            className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-all transform hover:scale-[1.02] shadow-lg"
                        >
                            Next Profile
                        </button>
                    ) : (
                        <button
                            onClick={onExit}
                            className="w-full bg-gray-100 text-gray-900 py-4 rounded-xl font-bold hover:bg-gray-200 transition-colors"
                        >
                            Back to Menu
                        </button>
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
