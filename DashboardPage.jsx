import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import GlassCard from '../components/GlassCard';

const sidebarItems = [
    { id: 'profile', icon: '📊', label: 'profileSummary' },
    { id: 'compatibility', icon: '📈', label: 'careerCompatibility' },
    { id: 'roadmap', icon: '📅', label: 'careerRoadmap' },
    { id: 'skillgap', icon: '🎯', label: 'skillGap' },
    { id: 'courses', icon: '📚', label: 'recommendedCourses' },
    { id: 'scholarships', icon: '🎓', label: 'scholarships' },
    { id: 'chat', icon: '🧠', label: 'aiAssistant' },
];

const courseData = [
    { title: 'Python for Data Science', platform: 'Coursera', price: 'Free', duration: '4 weeks', rating: 4.8, img: '🐍' },
    { title: 'Web Development Bootcamp', platform: 'Udemy', price: '₹499', duration: '12 weeks', rating: 4.7, img: '🌐' },
    { title: 'Machine Learning A-Z', platform: 'Coursera', price: 'Free', duration: '8 weeks', rating: 4.9, img: '🤖' },
    { title: 'Digital Marketing', platform: 'Google', price: 'Free', duration: '6 weeks', rating: 4.6, img: '📱' },
    { title: 'Financial Accounting', platform: 'NPTEL', price: 'Free', duration: '8 weeks', rating: 4.5, img: '💰' },
    { title: 'UI/UX Design Fundamentals', platform: 'Coursera', price: 'Free', duration: '4 weeks', rating: 4.7, img: '🎨' },
];

const scholarshipData = [
    { title: 'INSPIRE Scholarship', org: 'Govt of India', amount: '₹80,000/year', deadline: 'Oct 2026', eligibility: 'Top 1% in Board Exams' },
    { title: 'Central Sector Scheme', org: 'MHRD', amount: '₹20,000/year', deadline: 'Dec 2026', eligibility: 'Top 20% in Board Exams' },
    { title: 'NSP Merit Scholarship', org: 'National Portal', amount: '₹12,000/year', deadline: 'Nov 2026', eligibility: 'Family income < ₹6L' },
    { title: 'AICTE Pragati', org: 'AICTE', amount: '₹50,000/year', deadline: 'Sep 2026', eligibility: 'Girl students in tech' },
];

export default function DashboardPage() {
    const { user } = useAuth();
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState('profile');
    const [results, setResults] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('careercompass-results');
        if (saved) setResults(JSON.parse(saved));
    }, []);

    const topCareer = results?.careerMatches?.[0];

    const roadmapSteps = [
        { year: 'Now', title: 'Take Career Assessment', desc: 'Complete psychometric and aptitude tests', status: 'done' },
        { year: 'Year 1', title: 'Focus on Foundation', desc: 'Build core skills and prepare for entrance exams', status: 'current' },
        { year: 'Year 2', title: 'Entrance Exam Prep', desc: `Prepare for ${topCareer?.exams?.[0] || 'relevant exams'}`, status: 'upcoming' },
        { year: 'Year 3', title: 'Higher Education', desc: `Join ${topCareer?.colleges?.[0] || 'top college'} or similar institution`, status: 'upcoming' },
        { year: 'Year 4-5', title: 'Specialization', desc: 'Gain domain expertise and internship experience', status: 'upcoming' },
        { year: 'Year 6+', title: 'Career Launch', desc: `Start career as ${topCareer?.title || 'professional'}`, status: 'upcoming' },
    ];

    return (
        <div className="min-h-screen pt-20 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-[#1a1040] to-accent-950" />

            <div className="relative z-10 flex">
                {/* Sidebar - Desktop */}
                <aside className="hidden lg:block w-64 min-h-screen p-4 border-r border-white/10">
                    <div className="sticky top-24 space-y-1">
                        {sidebarItems.map(item => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`w-full sidebar-link flex items-center gap-3 text-sm font-medium ${activeTab === item.id ? 'active bg-primary-500/10 text-primary-400' : 'text-gray-400 hover:text-white'
                                    }`}
                            >
                                <span>{item.icon}</span>
                                <span>{t(item.label)}</span>
                            </button>
                        ))}
                    </div>
                </aside>

                {/* Mobile Sidebar Toggle */}
                <button
                    className="lg:hidden fixed bottom-6 left-6 z-50 w-12 h-12 rounded-full bg-primary-500 text-white flex items-center justify-center shadow-lg"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                >
                    ☰
                </button>

                {/* Mobile Sidebar */}
                {sidebarOpen && (
                    <div className="lg:hidden fixed inset-0 z-40">
                        <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
                        <aside className="absolute left-0 top-0 bottom-0 w-64 glass p-4 animate-slide-up">
                            <div className="pt-20 space-y-1">
                                {sidebarItems.map(item => (
                                    <button
                                        key={item.id}
                                        onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                                        className={`w-full sidebar-link flex items-center gap-3 text-sm font-medium ${activeTab === item.id ? 'active bg-primary-500/10 text-primary-400' : 'text-gray-400 hover:text-white'
                                            }`}
                                    >
                                        <span>{item.icon}</span>
                                        <span>{t(item.label)}</span>
                                    </button>
                                ))}
                            </div>
                        </aside>
                    </div>
                )}

                {/* Main Content */}
                <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl">
                    {/* Profile Summary */}
                    {activeTab === 'profile' && (
                        <div className="page-enter space-y-6">
                            <h2 className="text-2xl font-bold text-white mb-6">{t('profileSummary')}</h2>

                            {/* User Card */}
                            <GlassCard hover={false} className="flex flex-col sm:flex-row items-center gap-6">
                                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-3xl font-bold">
                                    {user?.name?.charAt(0) || 'U'}
                                </div>
                                <div className="text-center sm:text-left">
                                    <h3 className="text-xl font-bold text-white">{user?.name || 'Student'}</h3>
                                    <p className="text-gray-400 text-sm">{user?.email || 'student@example.com'}</p>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        <span className="px-3 py-1 text-xs rounded-full bg-primary-500/20 text-primary-300">{user?.role || 'Student'}</span>
                                        <span className="px-3 py-1 text-xs rounded-full bg-green-500/20 text-green-400">
                                            {results ? '✓ Assessment Complete' : '⏳ Assessment Pending'}
                                        </span>
                                        <span className="px-3 py-1 text-xs rounded-full bg-blue-500/20 text-blue-300">
                                            Stream: {results?.stream || 'Not Selected'}
                                        </span>
                                    </div>
                                </div>
                            </GlassCard>

                            {/* Quick Stats */}
                            {results && (
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    <GlassCard className="text-center !p-4">
                                        <div className="text-2xl font-bold gradient-text">{topCareer?.matchScore || 0}%</div>
                                        <div className="text-xs text-gray-400 mt-1">Top Match Score</div>
                                    </GlassCard>
                                    <GlassCard className="text-center !p-4">
                                        <div className="text-2xl font-bold text-white">{results?.careerMatches?.length || 0}</div>
                                        <div className="text-xs text-gray-400 mt-1">Career Matches</div>
                                    </GlassCard>
                                    <GlassCard className="text-center !p-4">
                                        <div className="text-2xl font-bold text-white">{results?.skillScores?.length || 0}</div>
                                        <div className="text-xs text-gray-400 mt-1">Skills Identified</div>
                                    </GlassCard>
                                    <GlassCard className="text-center !p-4">
                                        <div className="text-2xl font-bold text-green-400">Active</div>
                                        <div className="text-xs text-gray-400 mt-1">Account Status</div>
                                    </GlassCard>
                                </div>
                            )}

                            {!results && (
                                <GlassCard className="text-center !py-12" hover={false}>
                                    <div className="text-5xl mb-4">🎯</div>
                                    <h3 className="text-xl font-bold text-white mb-2">Start Your Career Assessment</h3>
                                    <p className="text-gray-400 mb-6">Take our AI-powered assessment to discover your ideal career path</p>
                                    <Link to="/assessment" className="btn-primary">Take Assessment Now</Link>
                                </GlassCard>
                            )}
                        </div>
                    )}

                    {/* Career Compatibility */}
                    {activeTab === 'compatibility' && results && (
                        <div className="page-enter space-y-6">
                            <h2 className="text-2xl font-bold text-white mb-6">{t('careerCompatibility')}</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {results.careerMatches?.map((career, i) => (
                                    <GlassCard key={career.id}>
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold ${i === 0 ? 'bg-gradient-to-br from-yellow-500 to-orange-500' : 'bg-gradient-to-br from-primary-500 to-accent-500'
                                                }`}>
                                                #{i + 1}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-white text-sm">{career.title}</h4>
                                                <p className="text-xs text-gray-400">{career.cluster}</p>
                                            </div>
                                        </div>
                                        <div className="mb-3">
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-gray-400">Match</span>
                                                <span className="font-bold gradient-text">{career.matchScore}%</span>
                                            </div>
                                            <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                                                <div className="h-full progress-fill rounded-full" style={{ width: `${career.matchScore}%` }} />
                                            </div>
                                        </div>
                                        <div className="text-xs text-gray-400">
                                            <p>💰 {career.salary}</p>
                                            <p>📈 {career.demand} demand</p>
                                        </div>
                                    </GlassCard>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Career Roadmap */}
                    {activeTab === 'roadmap' && (
                        <div className="page-enter">
                            <h2 className="text-2xl font-bold text-white mb-6">{t('careerRoadmap')}</h2>
                            <div className="relative">
                                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-accent-500" />
                                <div className="space-y-6">
                                    {roadmapSteps.map((step, i) => (
                                        <div key={i} className="relative flex gap-6 ml-2">
                                            <div className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${step.status === 'done' ? 'bg-green-500 text-white' :
                                                    step.status === 'current' ? 'bg-primary-500 text-white animate-pulse' :
                                                        'bg-white/10 text-gray-400'
                                                }`}>
                                                {step.status === 'done' ? '✓' : i + 1}
                                            </div>
                                            <GlassCard className={`flex-1 !p-4 ${step.status === 'current' ? 'ring-1 ring-primary-500/50' : ''}`} hover={false}>
                                                <div className="text-xs text-primary-400 font-medium mb-1">{step.year}</div>
                                                <h4 className="font-bold text-white mb-1">{step.title}</h4>
                                                <p className="text-sm text-gray-400">{step.desc}</p>
                                            </GlassCard>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Skill Gap */}
                    {activeTab === 'skillgap' && results && (
                        <div className="page-enter space-y-6">
                            <h2 className="text-2xl font-bold text-white mb-6">{t('skillGap')}</h2>
                            {topCareer && (
                                <GlassCard hover={false}>
                                    <h3 className="font-bold text-white mb-4">Skills needed for: {topCareer.title}</h3>
                                    <div className="space-y-4">
                                        {topCareer.skills?.map(skill => {
                                            const hasSkill = results.skillScores?.includes(skill);
                                            return (
                                                <div key={skill}>
                                                    <div className="flex items-center justify-between mb-1">
                                                        <span className="text-sm text-gray-300 capitalize">{skill.replace(/-/g, ' ')}</span>
                                                        <span className={`text-xs px-2 py-0.5 rounded-full ${hasSkill ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                                                            }`}>
                                                            {hasSkill ? '✓ You have this' : '✗ Gap identified'}
                                                        </span>
                                                    </div>
                                                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                                        <div className={`h-full rounded-full transition-all duration-1000 ${hasSkill ? 'bg-green-500 w-[85%]' : 'bg-red-500 w-[30%]'}`} />
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </GlassCard>
                            )}
                        </div>
                    )}

                    {/* Courses */}
                    {activeTab === 'courses' && (
                        <div className="page-enter space-y-6">
                            <h2 className="text-2xl font-bold text-white mb-6">{t('recommendedCourses')}</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {courseData.map((course, i) => (
                                    <GlassCard key={i}>
                                        <div className="flex items-start gap-4">
                                            <div className="text-3xl">{course.img}</div>
                                            <div className="flex-1">
                                                <h4 className="font-bold text-white text-sm mb-1">{course.title}</h4>
                                                <p className="text-xs text-gray-400 mb-2">{course.platform} • {course.duration}</p>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-yellow-400 text-xs">★ {course.rating}</span>
                                                    <span className={`text-xs px-2 py-0.5 rounded-full ${course.price === 'Free' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-300'
                                                        }`}>
                                                        {course.price}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </GlassCard>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Scholarships */}
                    {activeTab === 'scholarships' && (
                        <div className="page-enter space-y-6">
                            <h2 className="text-2xl font-bold text-white mb-6">{t('scholarships')}</h2>
                            <div className="space-y-4">
                                {scholarshipData.map((s, i) => (
                                    <GlassCard key={i} hover={false}>
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                            <div>
                                                <h4 className="font-bold text-white">{s.title}</h4>
                                                <p className="text-sm text-gray-400">{s.org}</p>
                                                <p className="text-xs text-gray-500 mt-1">Eligibility: {s.eligibility}</p>
                                            </div>
                                            <div className="text-right shrink-0">
                                                <div className="text-lg font-bold gradient-text">{s.amount}</div>
                                                <div className="text-xs text-gray-400">Deadline: {s.deadline}</div>
                                            </div>
                                        </div>
                                    </GlassCard>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* AI Chat Quick */}
                    {activeTab === 'chat' && (
                        <div className="page-enter">
                            <h2 className="text-2xl font-bold text-white mb-6">{t('aiAssistant')}</h2>
                            <GlassCard className="text-center !py-12" hover={false}>
                                <div className="text-5xl mb-4">🧠</div>
                                <h3 className="text-xl font-bold text-white mb-2">AI Career Counsellor</h3>
                                <p className="text-gray-400 mb-6">Get instant, personalized career advice from our AI</p>
                                <Link to="/chat" className="btn-primary">Open AI Chat →</Link>
                            </GlassCard>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
