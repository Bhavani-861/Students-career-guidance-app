import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import GlassCard from '../components/GlassCard';

export default function CareerResultsPage() {
    const { t } = useLanguage();
    const [results, setResults] = useState(null);
    const [selectedCareer, setSelectedCareer] = useState(null);

    useEffect(() => {
        const saved = localStorage.getItem('careercompass-results');
        if (saved) setResults(JSON.parse(saved));
    }, []);

    if (!results) {
        return (
            <div className="min-h-screen flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-[#1a1040] to-accent-950" />
                <div className="relative z-10 text-center">
                    <div className="text-6xl mb-6">📋</div>
                    <h2 className="text-2xl font-bold text-white mb-3">No Assessment Results Yet</h2>
                    <p className="text-gray-400 mb-6">Complete the career assessment to see your personalized results</p>
                    <Link to="/assessment" className="btn-primary">Take Assessment</Link>
                </div>
            </div>
        );
    }

    const { riasecScores, bigFiveScores, aptitudeScores, careerMatches } = results;

    // Radar chart data (CSS-based)
    const radarLabels = ['R', 'I', 'A', 'S', 'E', 'C'];
    const radarValues = radarLabels.map(k => riasecScores?.[k] || 0);

    return (
        <div className="min-h-screen pt-24 pb-12 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-[#1a1040] to-accent-950" />
            <div className="blob blob-1 opacity-10" />
            <div className="blob blob-2 opacity-10" />

            <div className="relative z-10 max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">{t('yourCareerProfile')}</h1>
                    <p className="text-gray-400">Based on your unique personality, interests, and aptitude</p>
                </div>

                {/* Profile Summary Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
                    {/* RIASEC Profile */}
                    <GlassCard className="col-span-1" hover={false}>
                        <h3 className="font-bold text-white mb-4 flex items-center gap-2">🎯 RIASEC Profile</h3>
                        <div className="space-y-3">
                            {[
                                { key: 'R', label: 'Realistic', color: 'bg-red-500' },
                                { key: 'I', label: 'Investigative', color: 'bg-blue-500' },
                                { key: 'A', label: 'Artistic', color: 'bg-purple-500' },
                                { key: 'S', label: 'Social', color: 'bg-green-500' },
                                { key: 'E', label: 'Enterprising', color: 'bg-orange-500' },
                                { key: 'C', label: 'Conventional', color: 'bg-cyan-500' },
                            ].map(item => (
                                <div key={item.key}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-gray-300">{item.label}</span>
                                        <span className="text-gray-400">{riasecScores?.[item.key] || 0}/10</span>
                                    </div>
                                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                        <div className={`h-full ${item.color} rounded-full transition-all duration-1000`} style={{ width: `${(riasecScores?.[item.key] || 0) * 10}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </GlassCard>

                    {/* Big Five */}
                    <GlassCard className="col-span-1" hover={false}>
                        <h3 className="font-bold text-white mb-4 flex items-center gap-2">🧠 Personality Traits</h3>
                        <div className="space-y-3">
                            {[
                                { key: 'openness', label: 'Openness', color: 'bg-purple-500' },
                                { key: 'conscientiousness', label: 'Conscientiousness', color: 'bg-blue-500' },
                                { key: 'extraversion', label: 'Extraversion', color: 'bg-yellow-500' },
                                { key: 'agreeableness', label: 'Agreeableness', color: 'bg-green-500' },
                                { key: 'neuroticism', label: 'Emotional Stability', color: 'bg-red-500' },
                            ].map(item => (
                                <div key={item.key}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-gray-300">{item.label}</span>
                                        <span className="text-gray-400">{bigFiveScores?.[item.key] || 0}/10</span>
                                    </div>
                                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                        <div className={`h-full ${item.color} rounded-full transition-all duration-1000`} style={{ width: `${(bigFiveScores?.[item.key] || 0) * 10}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </GlassCard>

                    {/* Aptitude */}
                    <GlassCard className="col-span-1" hover={false}>
                        <h3 className="font-bold text-white mb-4 flex items-center gap-2">📐 Aptitude Scores</h3>
                        <div className="space-y-6">
                            {[
                                { key: 'logical', label: 'Logical Reasoning', icon: '🧩', color: 'from-blue-500 to-cyan-500' },
                                { key: 'verbal', label: 'Verbal Ability', icon: '📖', color: 'from-purple-500 to-pink-500' },
                                { key: 'numerical', label: 'Numerical Ability', icon: '🔢', color: 'from-orange-500 to-red-500' },
                            ].map(item => (
                                <div key={item.key} className="text-center">
                                    <div className="text-2xl mb-1">{item.icon}</div>
                                    <div className="text-sm text-gray-400 mb-2">{item.label}</div>
                                    <div className="relative w-20 h-20 mx-auto">
                                        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 36 36">
                                            <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
                                            <circle cx="18" cy="18" r="15.9" fill="none" stroke="url(#grad)" strokeWidth="3" strokeDasharray={`${(aptitudeScores?.[item.key] || 0) * 10} 100`} strokeLinecap="round" />
                                        </svg>
                                        <div className="absolute inset-0 flex items-center justify-center text-lg font-bold text-white">
                                            {aptitudeScores?.[item.key] || 0}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <svg width="0" height="0"><defs><linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#6366f1" /><stop offset="100%" stopColor="#a855f7" /></linearGradient></defs></svg>
                    </GlassCard>
                </div>

                {/* Top 5 Careers */}
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    🏆 {t('topCareers')}
                </h2>

                <div className="space-y-4">
                    {careerMatches?.map((career, i) => (
                        <GlassCard
                            key={career.id}
                            className="!p-0 overflow-hidden"
                            hover={false}
                        >
                            <div className="p-6">
                                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                                    {/* Rank & Match */}
                                    <div className="flex lg:flex-col items-center gap-4 lg:gap-2">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold text-white ${i === 0 ? 'bg-gradient-to-br from-yellow-500 to-orange-500' :
                                                i === 1 ? 'bg-gradient-to-br from-gray-400 to-gray-500' :
                                                    i === 2 ? 'bg-gradient-to-br from-amber-700 to-amber-800' :
                                                        'bg-gradient-to-br from-primary-500 to-accent-500'
                                            }`}>
                                            #{i + 1}
                                        </div>
                                        <div className="text-center">
                                            <div className="text-2xl font-bold gradient-text">{career.matchScore}%</div>
                                            <div className="text-xs text-gray-400">{t('compatibility')}</div>
                                        </div>
                                    </div>

                                    {/* Career Info */}
                                    <div className="flex-1">
                                        <div className="flex flex-wrap items-center gap-3 mb-3">
                                            <h3 className="text-xl font-bold text-white">{career.title}</h3>
                                            <span className="px-2 py-0.5 text-xs rounded-full bg-primary-500/20 text-primary-300">{career.cluster}</span>
                                            <span className={`px-2 py-0.5 text-xs rounded-full ${career.demand === 'Very High' ? 'bg-green-500/20 text-green-400' :
                                                    career.demand === 'High' ? 'bg-blue-500/20 text-blue-400' :
                                                        'bg-yellow-500/20 text-yellow-400'
                                                }`}>
                                                📈 {career.demand} Demand
                                            </span>
                                        </div>

                                        <p className="text-gray-400 text-sm mb-4">{career.description}</p>

                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                                            <div>
                                                <div className="text-xs text-gray-500 mb-1">💰 {t('salaryRange')}</div>
                                                <div className="text-sm font-semibold text-white">{career.salary}</div>
                                            </div>
                                            <div>
                                                <div className="text-xs text-gray-500 mb-1">🎓 {t('educationPath')}</div>
                                                <div className="text-sm text-gray-300">{career.education}</div>
                                            </div>
                                            <div>
                                                <div className="text-xs text-gray-500 mb-1">📝 {t('entranceExams')}</div>
                                                <div className="text-sm text-gray-300">{career.exams?.join(', ')}</div>
                                            </div>
                                            <div>
                                                <div className="text-xs text-gray-500 mb-1">🏫 {t('topColleges')}</div>
                                                <div className="text-sm text-gray-300">{career.colleges?.slice(0, 3).join(', ')}</div>
                                            </div>
                                        </div>

                                        {/* Skills */}
                                        <div className="mb-4">
                                            <div className="text-xs text-gray-500 mb-2">{t('requiredSkills')}</div>
                                            <div className="flex flex-wrap gap-2">
                                                {career.skills?.map(skill => (
                                                    <span key={skill} className="px-2.5 py-1 text-xs rounded-lg glass text-gray-300">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Growth Trend */}
                                        <div>
                                            <div className="text-xs text-gray-500 mb-2">📊 Growth Trend (5 Year)</div>
                                            <div className="flex items-end gap-1 h-12">
                                                {career.growthData?.map((val, j) => (
                                                    <div
                                                        key={j}
                                                        className="flex-1 rounded-t bg-gradient-to-t from-primary-500 to-accent-500 transition-all duration-500"
                                                        style={{ height: `${val}%`, animationDelay: `${j * 100}ms` }}
                                                    />
                                                ))}
                                            </div>
                                            <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                                                <span>2021</span><span>2026</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Expand for video */}
                                <button
                                    onClick={() => setSelectedCareer(selectedCareer === career.id ? null : career.id)}
                                    className="mt-4 text-sm text-primary-400 hover:text-primary-300 transition-colors"
                                >
                                    {selectedCareer === career.id ? '▲ Hide Preview' : '▼ Watch Career Preview Video'}
                                </button>

                                {selectedCareer === career.id && (
                                    <div className="mt-4 rounded-xl overflow-hidden aspect-video bg-black/20">
                                        <iframe
                                            width="100%"
                                            height="100%"
                                            src={`https://www.youtube.com/embed/${career.youtubeId}`}
                                            title={`${career.title} preview`}
                                            frameBorder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                            className="rounded-xl"
                                        />
                                    </div>
                                )}
                            </div>
                        </GlassCard>
                    ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
                    <Link to="/dashboard" className="btn-primary !py-3 !px-8">View Dashboard →</Link>
                    <Link to="/report" className="btn-secondary !py-3 !px-8">📄 Download Report</Link>
                    <Link to="/chat" className="btn-secondary !py-3 !px-8">💬 Ask AI Counsellor</Link>
                </div>
            </div>
        </div>
    );
}
