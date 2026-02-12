import { type Profile, getImageUrl } from '../data/profiles';
import { motion } from 'framer-motion';

interface CardProps {
    profile: Profile;
}

export function Card({ profile }: CardProps) {
    const avatarUrl = getImageUrl();

    // Helper to format dates
    const formatDuration = (start: string | null, end: string | null) => {
        if (!start && !end) return '';
        return `${start || '?'} - ${end || 'Present'}`;
    };

    return (
        <motion.div
            className="bg-white rounded-xl shadow-2xl border border-gray-200 w-full max-w-5xl h-[70vh] flex overflow-hidden text-left"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
        >
            {/* Sidebar (Left) - Avatar & Key Info */}
            <div className="w-1/3 bg-gray-50 p-8 flex flex-col border-r border-gray-100 flex-shrink-0">
                <div className="flex flex-col items-center text-center mb-6">
                    <div className="w-32 h-32 rounded-full border-4 border-white shadow-md overflow-hidden bg-gray-200 mb-4">
                        <img src={avatarUrl} alt={profile.name} className="w-full h-full object-cover" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 leading-tight mb-2">{profile.name}</h2>
                    <p className="text-sm text-gray-600 font-medium">{profile.headline}</p>
                </div>

                <div className="mt-auto">
                    <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        {profile.location}
                    </div>
                </div>
            </div>

            {/* Main Content (Right) - Scrollable details */}
            <div className="w-2/3 p-8 overflow-y-auto custom-scrollbar">
                <div className="space-y-6">
                    <section>
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">About</h3>
                        <p className="text-gray-800 leading-relaxed text-sm">{profile.about}</p>
                    </section>

                    {profile.experience.length > 0 && (
                        <section>
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Experience</h3>
                            <div className="space-y-4">
                                {profile.experience.map((exp, i) => (
                                    <div key={i} className="pl-4 border-l-2 border-gray-200">
                                        <h4 className="text-sm font-bold text-gray-900">{exp.title}</h4>
                                        <p className="text-xs text-gray-600">{exp.company}</p>
                                        <p className="text-xs text-gray-400 mt-1">{formatDuration(exp.start_date, exp.end_date)}</p>
                                        {exp.description && (
                                            <p className="text-xs text-gray-500 mt-2">{exp.description}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {profile.education.length > 0 && (
                        <section>
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Education</h3>
                            <div className="space-y-4">
                                {profile.education.filter(edu => edu.school).map((edu, i) => (
                                    <div key={i} className="pl-4 border-l-2 border-gray-200">
                                        <h4 className="text-sm font-bold text-gray-900">{edu.school}</h4>
                                        {edu.degree && <p className="text-xs text-gray-600">{edu.degree}</p>}
                                        <p className="text-xs text-gray-400 mt-1">{formatDuration(edu.start_date, edu.end_date)}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
