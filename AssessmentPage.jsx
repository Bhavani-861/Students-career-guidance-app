import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import GlassCard from '../components/GlassCard';
import {
    getInterestQuestions, getPersonalityQuestions, getAptitudeQuestions,
    getSkillOptions, calculateRiasecScores, calculateBigFiveScores, calculateAptitudeScores
} from '../utils/questionEngine';
import { calculateCareerMatches } from '../utils/careerMatcher';

const sectionConfig = [
    { key: 'interest', icon: '🎯', color: 'from-blue-500 to-cyan-500' },
    { key: 'personality', icon: '🧠', color: 'from-purple-500 to-pink-500' },
    { key: 'aptitude', icon: '📐', color: 'from-orange-500 to-red-500' },
    { key: 'skills', icon: '💪', color: 'from-green-500 to-emerald-500' },
];

export default function AssessmentPage() {
    const { t } = useLanguage();
    const { user, login } = useAuth();
    const navigate = useNavigate();

    const [currentSection, setCurrentSection] = useState(0);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState({ interest: {}, personality: {}, aptitude: {}, skills: [] });
    const [stream, setStream] = useState('all');
    const [showStreamSelect, setShowStreamSelect] = useState(true);
    const [timerEnabled, setTimerEnabled] = useState(false);
    const [timeLeft, setTimeLeft] = useState(1200); // 20 min
    const [submitting, setSubmitting] = useState(false);

    // Generate questions once per session
    const questions = useMemo(() => ({
        interest: getInterestQuestions(12),
        personality: getPersonalityQuestions(10),
        aptitude: getAptitudeQuestions(stream, 12),
        skills: getSkillOptions(),
    }), [stream]);

    const sections = sectionConfig.map(s => ({
        ...s,
        label: t(s.key + 'Test'),
        questions: questions[s.key],
        totalQ: s.key === 'skills' ? 1 : questions[s.key].length,
    }));

    // Timer
    useEffect(() => {
        if (!timerEnabled || showStreamSelect) return;
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) { clearInterval(timer); handleSubmit(); return 0; }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [timerEnabled, showStreamSelect]);

    const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

    const totalQuestions = sections.reduce((sum, s) => sum + s.totalQ, 0);
    const answeredCount = Object.keys(answers.interest).length + Object.keys(answers.personality).length +
        Object.keys(answers.aptitude).length + (answers.skills.length > 0 ? 1 : 0);
    const progressPercent = Math.round((answeredCount / totalQuestions) * 100);

    const currentSectionKey = sectionConfig[currentSection].key;
    const currentQuestions = questions[currentSectionKey];

    const handleLikertAnswer = (value) => {
        setAnswers(prev => ({
            ...prev,
            [currentSectionKey]: { ...prev[currentSectionKey], [currentQuestion]: value }
        }));
        // Auto-advance
        setTimeout(() => {
            if (currentQuestion < currentQuestions.length - 1) {
                setCurrentQuestion(prev => prev + 1);
            }
        }, 300);
    };

    const handleAptitudeAnswer = (optionIndex) => {
        setAnswers(prev => ({
            ...prev,
            aptitude: { ...prev.aptitude, [currentQuestion]: optionIndex }
        }));
    };

    const handleSkillToggle = (skillName) => {
        setAnswers(prev => ({
            ...prev,
            skills: prev.skills.includes(skillName)
                ? prev.skills.filter(s => s !== skillName)
                : [...prev.skills, skillName]
        }));
    };

    const goNextSection = () => {
        if (currentSection < 3) {
            setCurrentSection(prev => prev + 1);
            setCurrentQuestion(0);
        }
    };

    const goPrevSection = () => {
        if (currentSection > 0) {
            setCurrentSection(prev => prev - 1);
            setCurrentQuestion(0);
        }
    };

    const handleSubmit = () => {
        setSubmitting(true);

        const riasecScores = calculateRiasecScores(answers.interest, questions.interest);
        const bigFiveScores = calculateBigFiveScores(answers.personality, questions.personality);
        const aptitudeScores = calculateAptitudeScores(answers.aptitude, questions.aptitude);

        const assessmentResults = {
            riasecScores,
            bigFiveScores,
            aptitudeScores,
            skillScores: answers.skills,
        };

        const careerMatches = calculateCareerMatches(assessmentResults);

        const results = {
            ...assessmentResults,
            careerMatches,
            completedAt: new Date().toISOString(),
            stream,
        };

        // Save to user
        if (user) {
            login({ ...user, assessmentCompleted: true, results });
        }

        localStorage.setItem('careercompass-results', JSON.stringify(results));

        setTimeout(() => {
            navigate('/results');
        }, 1500);
    };

    // Stream selection
    if (showStreamSelect) {
        const streams = [
            { id: 'MPC', label: 'MPC (Maths, Physics, Chemistry)', icon: '📐' },
            { id: 'BiPC', label: 'BiPC (Biology, Physics, Chemistry)', icon: '🧬' },
            { id: 'CEC', label: 'CEC (Commerce, Economics, Civics)', icon: '📊' },
            { id: 'MEC', label: 'MEC (Maths, Economics, Commerce)', icon: '📈' },
            { id: 'Computer Science', label: 'Computer Science', icon: '💻' },
            { id: 'Arts & Humanities', label: 'Arts & Humanities', icon: '🎨' },
            { id: 'Diploma', label: 'Diploma (Engineering)', icon: '🔧' },
            { id: 'ITI', label: 'ITI / Vocational', icon: '⚙️' },
            { id: 'all', label: 'Other / General', icon: '📚' },
        ];

        return (
            <div className="min-h-screen pt-24 pb-12 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-[#1a1040] to-accent-950" />
                <div className="blob blob-1 opacity-20" />
                <div className="blob blob-2 opacity-20" />
                <div className="relative z-10 max-w-3xl mx-auto px-4">
                    <div className="text-center mb-10">
                        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">{t('selectStream')}</h1>
                        <p className="text-gray-400">Choose your academic stream for personalized questions</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {streams.map(s => (
                            <GlassCard
                                key={s.id}
                                onClick={() => { setStream(s.id); setShowStreamSelect(false); }}
                                className={`!p-4 cursor-pointer transition-all ${stream === s.id ? 'ring-2 ring-primary-500' : ''}`}
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">{s.icon}</span>
                                    <span className="text-white font-medium">{s.label}</span>
                                </div>
                            </GlassCard>
                        ))}
                    </div>

                    <div className="mt-8 flex items-center justify-center gap-4">
                        <label className="flex items-center gap-2 text-gray-300 text-sm cursor-pointer">
                            <input
                                type="checkbox"
                                checked={timerEnabled}
                                onChange={(e) => setTimerEnabled(e.target.checked)}
                                className="rounded border-white/20 bg-white/5 text-primary-500 focus:ring-primary-500"
                            />
                            Enable Timer (20 minutes)
                        </label>
                    </div>
                </div>
            </div>
        );
    }

    // Submitting state
    if (submitting) {
        return (
            <div className="min-h-screen flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-[#1a1040] to-accent-950" />
                <div className="relative z-10 text-center">
                    <div className="w-20 h-20 rounded-full border-4 border-primary-500 border-t-transparent animate-spin mx-auto mb-6" />
                    <h2 className="text-2xl font-bold text-white mb-2">AI is Analyzing Your Profile...</h2>
                    <p className="text-gray-400">Finding your perfect career matches</p>
                </div>
            </div>
        );
    }

    // Render assessment
    return (
        <div className="min-h-screen pt-24 pb-12 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-[#1a1040] to-accent-950" />
            <div className="blob blob-1 opacity-10" />
            <div className="relative z-10 max-w-4xl mx-auto px-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-2xl font-bold text-white">{t('assessment')}</h1>
                    {timerEnabled && (
                        <div className={`px-4 py-2 rounded-xl glass text-sm font-mono font-bold ${timeLeft < 120 ? 'text-red-400' : 'text-white'}`}>
                            ⏱️ {formatTime(timeLeft)}
                        </div>
                    )}
                </div>

                {/* Section Tabs */}
                <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                    {sections.map((section, i) => (
                        <button
                            key={section.key}
                            onClick={() => { setCurrentSection(i); setCurrentQuestion(0); }}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${i === currentSection
                                    ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                                    : i < currentSection
                                        ? 'text-green-400 glass'
                                        : 'text-gray-400 glass'
                                }`}
                        >
                            <span>{section.icon}</span>
                            <span>{section.label}</span>
                            {i < currentSection && <span className="text-green-400">✓</span>}
                        </button>
                    ))}
                </div>

                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="flex justify-between text-xs text-gray-400 mb-2">
                        <span>{t('progress')}: {progressPercent}%</span>
                        <span>{answeredCount} / {totalQuestions} {t('question').toLowerCase()}s</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="progress-fill h-full rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
                    </div>
                </div>

                {/* Question Area */}
                <GlassCard className="!p-8 min-h-[400px]" hover={false}>
                    {/* Interest & Personality - Likert scale */}
                    {(currentSectionKey === 'interest' || currentSectionKey === 'personality') && (
                        <div className="animate-fade-in">
                            <div className="flex items-center justify-between mb-6">
                                <span className="text-sm text-primary-400 font-medium">
                                    {t('question')} {currentQuestion + 1} {t('of')} {currentQuestions.length}
                                </span>
                                <span className={`text-xs px-2 py-1 rounded-full ${currentQuestions[currentQuestion]?.difficulty === 'easy' ? 'bg-green-500/20 text-green-400' :
                                        currentQuestions[currentQuestion]?.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                            'bg-red-500/20 text-red-400'
                                    }`}>
                                    {currentQuestions[currentQuestion]?.difficulty}
                                </span>
                            </div>

                            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-8 leading-relaxed">
                                {currentQuestions[currentQuestion]?.text}
                            </h2>

                            {/* Likert Scale */}
                            <div className="space-y-3">
                                {[
                                    { value: 1, label: 'Strongly Disagree', color: 'hover:bg-red-500/20 hover:border-red-500/30' },
                                    { value: 2, label: 'Disagree', color: 'hover:bg-orange-500/20 hover:border-orange-500/30' },
                                    { value: 3, label: 'Neutral', color: 'hover:bg-yellow-500/20 hover:border-yellow-500/30' },
                                    { value: 4, label: 'Agree', color: 'hover:bg-blue-500/20 hover:border-blue-500/30' },
                                    { value: 5, label: 'Strongly Agree', color: 'hover:bg-green-500/20 hover:border-green-500/30' },
                                ].map(option => (
                                    <button
                                        key={option.value}
                                        onClick={() => handleLikertAnswer(option.value)}
                                        className={`w-full text-left px-5 py-3.5 rounded-xl border transition-all duration-200 ${answers[currentSectionKey][currentQuestion] === option.value
                                                ? 'bg-primary-500/20 border-primary-500/50 text-primary-300'
                                                : `border-white/10 text-gray-300 ${option.color}`
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${answers[currentSectionKey][currentQuestion] === option.value ? 'border-primary-400' : 'border-gray-500'
                                                }`}>
                                                {answers[currentSectionKey][currentQuestion] === option.value && (
                                                    <div className="w-2.5 h-2.5 rounded-full bg-primary-400" />
                                                )}
                                            </div>
                                            <span>{option.label}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* Question Nav */}
                            <div className="flex items-center justify-between mt-8">
                                <button
                                    onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
                                    disabled={currentQuestion === 0}
                                    className="px-4 py-2 rounded-xl glass text-sm disabled:opacity-30 hover:bg-white/10 transition-colors"
                                >
                                    ← {t('previous')}
                                </button>
                                <div className="flex gap-1.5">
                                    {currentQuestions.map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setCurrentQuestion(i)}
                                            className={`w-2.5 h-2.5 rounded-full transition-all ${i === currentQuestion ? 'bg-primary-500 scale-125' :
                                                    answers[currentSectionKey][i] !== undefined ? 'bg-green-500' : 'bg-white/20'
                                                }`}
                                        />
                                    ))}
                                </div>
                                {currentQuestion < currentQuestions.length - 1 ? (
                                    <button
                                        onClick={() => setCurrentQuestion(prev => prev + 1)}
                                        className="px-4 py-2 rounded-xl bg-primary-500/20 text-primary-300 text-sm hover:bg-primary-500/30 transition-colors"
                                    >
                                        {t('next')} →
                                    </button>
                                ) : (
                                    <button
                                        onClick={goNextSection}
                                        className="btn-primary text-sm !py-2"
                                    >
                                        Next Section →
                                    </button>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Aptitude - Multiple Choice */}
                    {currentSectionKey === 'aptitude' && (
                        <div className="animate-fade-in">
                            <div className="flex items-center justify-between mb-6">
                                <span className="text-sm text-primary-400 font-medium">
                                    {t('question')} {currentQuestion + 1} {t('of')} {currentQuestions.length}
                                </span>
                                <span className={`text-xs px-2 py-1 rounded-full ${currentQuestions[currentQuestion]?.difficulty === 'easy' ? 'bg-green-500/20 text-green-400' :
                                        currentQuestions[currentQuestion]?.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                            'bg-red-500/20 text-red-400'
                                    }`}>
                                    {currentQuestions[currentQuestion]?.difficulty}
                                </span>
                            </div>

                            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-8 leading-relaxed">
                                {currentQuestions[currentQuestion]?.text}
                            </h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {currentQuestions[currentQuestion]?.options?.map((option, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleAptitudeAnswer(i)}
                                        className={`text-left px-5 py-3.5 rounded-xl border transition-all duration-200 ${answers.aptitude[currentQuestion] === i
                                                ? 'bg-primary-500/20 border-primary-500/50 text-primary-300'
                                                : 'border-white/10 text-gray-300 hover:bg-white/5 hover:border-white/20'
                                            }`}
                                    >
                                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white/10 text-sm font-bold mr-3">
                                            {String.fromCharCode(65 + i)}
                                        </span>
                                        {option}
                                    </button>
                                ))}
                            </div>

                            <div className="flex items-center justify-between mt-8">
                                <button
                                    onClick={() => currentQuestion > 0 ? setCurrentQuestion(prev => prev - 1) : goPrevSection()}
                                    className="px-4 py-2 rounded-xl glass text-sm hover:bg-white/10 transition-colors"
                                >
                                    ← {t('previous')}
                                </button>
                                {currentQuestion < currentQuestions.length - 1 ? (
                                    <button onClick={() => setCurrentQuestion(prev => prev + 1)} className="px-4 py-2 rounded-xl bg-primary-500/20 text-primary-300 text-sm hover:bg-primary-500/30 transition-colors">
                                        {t('next')} →
                                    </button>
                                ) : (
                                    <button onClick={goNextSection} className="btn-primary text-sm !py-2">Next Section →</button>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Skills - Multi-select */}
                    {currentSectionKey === 'skills' && (
                        <div className="animate-fade-in">
                            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-2">{t('skillsTest')}</h2>
                            <p className="text-gray-400 mb-6">Select all skills you are confident in or enjoy:</p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {questions.skills.map(skill => (
                                    <button
                                        key={skill.id}
                                        onClick={() => handleSkillToggle(skill.name)}
                                        className={`text-left px-4 py-3 rounded-xl border transition-all duration-200 ${answers.skills.includes(skill.name)
                                                ? 'bg-primary-500/20 border-primary-500/50 text-primary-300'
                                                : 'border-white/10 text-gray-300 hover:bg-white/5'
                                            }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <div className="font-medium text-sm">{skill.label}</div>
                                                <div className="text-xs text-gray-500">{skill.category}</div>
                                            </div>
                                            {answers.skills.includes(skill.name) && (
                                                <span className="text-primary-400 text-lg">✓</span>
                                            )}
                                        </div>
                                    </button>
                                ))}
                            </div>

                            <div className="flex items-center justify-between mt-8">
                                <button onClick={goPrevSection} className="px-4 py-2 rounded-xl glass text-sm hover:bg-white/10 transition-colors">
                                    ← {t('previous')}
                                </button>
                                <button onClick={handleSubmit} className="btn-primary !py-3 !px-8 text-lg">
                                    🚀 {t('submit')}
                                </button>
                            </div>
                        </div>
                    )}
                </GlassCard>
            </div>
        </div>
    );
}
