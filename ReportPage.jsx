import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import GlassCard from '../components/GlassCard';

export default function ReportPage() {
    const { t } = useLanguage();
    const { user } = useAuth();
    const [results, setResults] = useState(null);
    const [generating, setGenerating] = useState(false);
    const reportRef = useRef(null);

    useEffect(() => {
        const saved = localStorage.getItem('careercompass-results');
        if (saved) setResults(JSON.parse(saved));
    }, []);

    const handleDownload = async () => {
        setGenerating(true);
        try {
            const html2pdf = (await import('html2pdf.js')).default;
            const element = reportRef.current;
            const opt = {
                margin: [10, 10, 10, 10],
                filename: `CareerCompass_Report_${user?.name || 'Student'}.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true, backgroundColor: '#0f0e17' },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
                pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
            };
            await html2pdf().set(opt).from(element).save();
        } catch (err) {
            console.error('PDF generation error:', err);
            alert('PDF download requires the html2pdf.js library. Please ensure it is installed.');
        }
        setGenerating(false);
    };

    const topCareer = results?.careerMatches?.[0];

    if (!results) {
        return (
            <div className="min-h-screen flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-[#1a1040] to-accent-950" />
                <div className="relative z-10 text-center">
                    <div className="text-6xl mb-6">📄</div>
                    <h2 className="text-2xl font-bold text-white mb-3">No Report Available</h2>
                    <p className="text-gray-400 mb-6">Complete the career assessment first to generate your report</p>
                    <Link to="/assessment" className="btn-primary">Take Assessment</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-12 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-[#1a1040] to-accent-950" />
            <div className="relative z-10 max-w-4xl mx-auto px-4">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-white mb-3">{t('downloadReport')}</h1>
                    <p className="text-gray-400 mb-6">Your comprehensive 15-section career analysis report</p>
                    <button
                        onClick={handleDownload}
                        disabled={generating}
                        className="btn-primary !py-3 !px-8 text-lg"
                    >
                        {generating ? (
                            <span className="flex items-center gap-2">
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                Generating PDF...
                            </span>
                        ) : (
                            '📥 Download PDF Report'
                        )}
                    </button>
                </div>

                {/* Report Preview / Content */}
                <GlassCard hover={false} className="!p-0 overflow-hidden">
                    <div ref={reportRef} className="bg-[#0f0e17] text-white" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {/* Cover Page */}
                        <div className="p-8 text-center border-b border-white/10 min-h-[400px] flex flex-col items-center justify-center" style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e1b4b 100%)' }}>
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">C</div>
                            <h1 className="text-3xl font-bold mb-2">Career Assessment Report</h1>
                            <h2 className="text-xl text-indigo-300 mb-4">CareerCompass AI – Smart Future Planner</h2>
                            <div className="text-gray-400 text-sm">
                                <p>Prepared for: <strong className="text-white">{user?.name || 'Student'}</strong></p>
                                <p>Date: {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                <p>Stream: {results.stream || 'General'}</p>
                            </div>
                            <div className="mt-4 px-4 py-2 rounded-full bg-green-500/20 text-green-300 text-xs">🔒 Confidential Report</div>
                        </div>

                        {/* Section 1: Personality Profile */}
                        <div className="p-8 border-b border-white/10">
                            <h2 className="text-xl font-bold mb-4 text-indigo-300">1. Personality Profile (RIASEC)</h2>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                {[
                                    { key: 'R', label: 'Realistic', desc: 'Hands-on, practical' },
                                    { key: 'I', label: 'Investigative', desc: 'Analytical, curious' },
                                    { key: 'A', label: 'Artistic', desc: 'Creative, expressive' },
                                    { key: 'S', label: 'Social', desc: 'Helpful, collaborative' },
                                    { key: 'E', label: 'Enterprising', desc: 'Leader, persuasive' },
                                    { key: 'C', label: 'Conventional', desc: 'Organized, detail-oriented' },
                                ].map(item => (
                                    <div key={item.key} className="bg-white/5 rounded-lg p-3">
                                        <div className="text-2xl font-bold text-indigo-400">{results.riasecScores?.[item.key] || 0}/10</div>
                                        <div className="text-sm font-medium">{item.label}</div>
                                        <div className="text-xs text-gray-500">{item.desc}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Section 2: Big Five Traits */}
                        <div className="p-8 border-b border-white/10">
                            <h2 className="text-xl font-bold mb-4 text-indigo-300">2. Big Five Personality Traits</h2>
                            <div className="space-y-3">
                                {[
                                    { key: 'openness', label: 'Openness to Experience' },
                                    { key: 'conscientiousness', label: 'Conscientiousness' },
                                    { key: 'extraversion', label: 'Extraversion' },
                                    { key: 'agreeableness', label: 'Agreeableness' },
                                    { key: 'neuroticism', label: 'Emotional Stability' },
                                ].map(item => (
                                    <div key={item.key}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>{item.label}</span>
                                            <span className="text-indigo-300">{results.bigFiveScores?.[item.key] || 0}/10</span>
                                        </div>
                                        <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                                            <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" style={{ width: `${(results.bigFiveScores?.[item.key] || 0) * 10}%` }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Section 3: Strength Analysis */}
                        <div className="p-8 border-b border-white/10">
                            <h2 className="text-xl font-bold mb-4 text-indigo-300">3. Strength Analysis</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="bg-white/5 rounded-lg p-4 text-center">
                                    <div className="text-3xl font-bold text-blue-400">{results.aptitudeScores?.logical || 0}/10</div>
                                    <div className="text-sm">Logical Reasoning</div>
                                </div>
                                <div className="bg-white/5 rounded-lg p-4 text-center">
                                    <div className="text-3xl font-bold text-purple-400">{results.aptitudeScores?.verbal || 0}/10</div>
                                    <div className="text-sm">Verbal Ability</div>
                                </div>
                                <div className="bg-white/5 rounded-lg p-4 text-center">
                                    <div className="text-3xl font-bold text-orange-400">{results.aptitudeScores?.numerical || 0}/10</div>
                                    <div className="text-sm">Numerical Ability</div>
                                </div>
                            </div>
                            <div className="mt-4">
                                <h3 className="font-medium text-sm mb-2">Your Identified Skills:</h3>
                                <div className="flex flex-wrap gap-2">
                                    {results.skillScores?.map(s => (
                                        <span key={s} className="px-3 py-1 text-xs rounded-full bg-indigo-500/20 text-indigo-300 capitalize">{s.replace(/-/g, ' ')}</span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Section 4: Top 5 Careers */}
                        <div className="p-8 border-b border-white/10">
                            <h2 className="text-xl font-bold mb-4 text-indigo-300">4. Top 5 Recommended Careers</h2>
                            {results.careerMatches?.map((career, i) => (
                                <div key={career.id} className="mb-4 bg-white/5 rounded-lg p-4">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="text-lg font-bold text-indigo-400">#{i + 1}</span>
                                        <span className="font-bold text-lg">{career.title}</span>
                                        <span className="text-sm text-indigo-300">{career.matchScore}% match</span>
                                    </div>
                                    <p className="text-sm text-gray-400 mb-2">{career.description}</p>
                                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-300">
                                        <div>💰 {career.salary}</div>
                                        <div>📈 {career.demand} demand</div>
                                        <div>🎓 {career.education}</div>
                                        <div>📝 {career.exams?.join(', ')}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Section 5: Skill Development Plan */}
                        <div className="p-8 border-b border-white/10">
                            <h2 className="text-xl font-bold mb-4 text-indigo-300">5. Skill Development Plan</h2>
                            {topCareer && (
                                <div className="space-y-3">
                                    {topCareer.skills?.map((skill, i) => (
                                        <div key={skill} className="bg-white/5 rounded-lg p-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-7 h-7 rounded-full bg-indigo-500/20 flex items-center justify-center text-xs font-bold text-indigo-300">{i + 1}</div>
                                                <div>
                                                    <div className="font-medium text-sm capitalize">{skill.replace(/-/g, ' ')}</div>
                                                    <div className="text-xs text-gray-500">
                                                        {results.skillScores?.includes(skill) ? '✅ You have this skill' : '🎯 Focus area - build this skill'}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Section 6: 3-Year Roadmap */}
                        <div className="p-8 border-b border-white/10">
                            <h2 className="text-xl font-bold mb-4 text-indigo-300">6. 3-Year Career Roadmap</h2>
                            <div className="space-y-4">
                                {[
                                    { year: 'Year 1', tasks: ['Focus on academic excellence', 'Build foundational skills', 'Research career options in depth', 'Join related clubs/communities'] },
                                    { year: 'Year 2', tasks: ['Prepare for entrance exams', 'Start skill-building projects', 'Attend workshops and webinars', 'Build a portfolio or resume'] },
                                    { year: 'Year 3', tasks: ['Apply to colleges/programs', 'Gain internship experience', 'Network with professionals', 'Achieve certification milestones'] },
                                ].map(item => (
                                    <div key={item.year} className="bg-white/5 rounded-lg p-4">
                                        <h3 className="font-bold text-indigo-400 mb-2">{item.year}</h3>
                                        <ul className="space-y-1">
                                            {item.tasks.map((task, i) => (
                                                <li key={i} className="text-sm text-gray-300 flex items-center gap-2">
                                                    <span className="text-indigo-400">→</span> {task}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Section 7: Suggested Certifications */}
                        <div className="p-8 border-b border-white/10">
                            <h2 className="text-xl font-bold mb-4 text-indigo-300">7. Suggested Certifications</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {[
                                    { title: 'Google Data Analytics', platform: 'Coursera', cost: 'Free', duration: '6 months' },
                                    { title: 'AWS Cloud Practitioner', platform: 'AWS', cost: '₹5,000', duration: '3 months' },
                                    { title: 'Python Programming', platform: 'NPTEL', cost: 'Free', duration: '4 weeks' },
                                    { title: 'Digital Marketing', platform: 'Google', cost: 'Free', duration: '6 weeks' },
                                ].map((cert, i) => (
                                    <div key={i} className="bg-white/5 rounded-lg p-3">
                                        <div className="font-medium text-sm">{cert.title}</div>
                                        <div className="text-xs text-gray-500">{cert.platform} • {cert.duration} • {cert.cost}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Section 8: Motivational Note */}
                        <div className="p-8" style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e1b4b 100%)' }}>
                            <h2 className="text-xl font-bold mb-4 text-indigo-300">8. A Note of Encouragement 💙</h2>
                            <div className="bg-white/5 rounded-lg p-6 text-center">
                                <p className="text-lg italic text-gray-300 mb-4">
                                    "The future belongs to those who believe in the beauty of their dreams."
                                </p>
                                <p className="text-sm text-gray-400 mb-4">
                                    Dear {user?.name || 'Student'}, your unique combination of interests, skills, and personality makes you special.
                                    Remember that every successful person was once a beginner. Stay curious, work hard, and never stop learning.
                                    Your career journey is just beginning, and the best is yet to come!
                                </p>
                                <p className="text-indigo-300 font-medium">— CareerCompass AI Team 🚀</p>
                                <div className="mt-4 text-xs text-gray-500">
                                    🔒 This report is private and confidential.
                                    <br />Generated by CareerCompass AI on {new Date().toLocaleDateString('en-IN')}
                                </div>
                            </div>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
}
