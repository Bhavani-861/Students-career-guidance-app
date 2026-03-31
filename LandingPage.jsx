import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import AnimatedCounter from '../components/AnimatedCounter';
import GlassCard from '../components/GlassCard';
import Footer from '../components/Footer';

const testimonials = [
    { name: 'Priya Sharma', role: 'Class 12, MPC', text: 'CareerCompass AI helped me discover that Data Science was my perfect match! The assessment was eye-opening.', rating: 5, location: 'Hyderabad' },
    { name: 'Rahul Verma', role: 'BTech Student', text: 'The AI chatbot answered all my doubts about career switching. Best career platform I have used!', rating: 5, location: 'Delhi' },
    { name: 'Anjali Reddy', role: 'Class 10, BiPC', text: 'I was confused between medicine and pharmacy. The detailed career comparison helped me make the right choice.', rating: 5, location: 'Vijayawada' },
    { name: 'Mohammed Irfan', role: 'ITI Student', text: 'Finally a platform that cares about ITI and polytechnic students! The vocational career paths are amazing.', rating: 5, location: 'Chennai' },
];

export default function LandingPage() {
    const { t } = useLanguage();
    const [activeTestimonial, setActiveTestimonial] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveTestimonial(prev => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-[#1a1040] to-accent-950" />
                <div className="blob blob-1" />
                <div className="blob blob-2" />
                <div className="blob blob-3" />

                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.03]" style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
                    backgroundSize: '50px 50px'
                }} />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary-300 mb-8 animate-fade-in">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        AI-Powered Career Guidance Platform
                    </div>

                    {/* Headline */}
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-slide-up">
                        {t('heroTitle').split(' ').map((word, i) => (
                            <span key={i}>
                                {['Perfect', 'Career', 'AI', 'सही', 'करियर', 'సరైన', 'కెరీర్'].includes(word) ? (
                                    <span className="gradient-text">{word} </span>
                                ) : (
                                    <span>{word} </span>
                                )}
                            </span>
                        ))}
                    </h1>

                    <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        {t('heroSubtitle')}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: '0.4s' }}>
                        <Link to="/assessment" className="btn-primary text-lg !px-8 !py-4 animate-pulse-glow">
                            🚀 {t('startAssessment')}
                        </Link>
                        <Link to="/auth" className="btn-secondary text-lg !px-8 !py-4 !text-white !border-white/30 hover:!bg-white/10">
                            {t('learnMore')}
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.6s' }}>
                        {[
                            { value: 1500, suffix: '+', label: t('careers'), icon: '🎯' },
                            { value: 200, suffix: '+', label: t('courses'), icon: '📚' },
                            { value: 100, suffix: '+', label: t('exams'), icon: '📝' },
                        ].map((stat, i) => (
                            <div key={i} className="glass rounded-2xl p-4 sm:p-6 text-center group hover:bg-white/10 transition-all duration-300">
                                <div className="text-2xl mb-2">{stat.icon}</div>
                                <div className="text-2xl sm:text-4xl font-bold text-white mb-1">
                                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                                </div>
                                <div className="text-xs sm:text-sm text-gray-400">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-subtle">
                    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                            <span className="gradient-text">{t('howItWorks')}</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                            Three simple steps to discover your ideal career path
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { step: '01', title: t('step1Title'), desc: t('step1Desc'), icon: '📋', color: 'from-blue-500 to-cyan-500' },
                            { step: '02', title: t('step2Title'), desc: t('step2Desc'), icon: '🧠', color: 'from-primary-500 to-accent-500' },
                            { step: '03', title: t('step3Title'), desc: t('step3Desc'), icon: '🗺️', color: 'from-accent-500 to-pink-500' },
                        ].map((item, i) => (
                            <GlassCard key={i} className="text-center relative overflow-hidden group">
                                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${item.color}`} />
                                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                    {item.icon}
                                </div>
                                <div className="text-xs font-bold text-primary-400 mb-2">STEP {item.step}</div>
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                            </GlassCard>
                        ))}
                    </div>

                    {/* Connecting line */}
                    <div className="hidden md:block relative mt-[-180px] mb-[120px] z-0">
                        <div className="absolute top-1/2 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-blue-500 via-primary-500 to-pink-500 opacity-20" />
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-950/10 to-transparent dark:via-primary-950/30" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                            <span className="gradient-text">Powerful Features</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                            Everything you need for complete career guidance
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { icon: '🧠', title: 'Psychometric Assessment', desc: 'RIASEC-based interest test and Big Five personality analysis', color: 'border-blue-500/30' },
                            { icon: '🤖', title: 'AI Career Matching', desc: 'Advanced algorithm matches you with ideal career paths', color: 'border-purple-500/30' },
                            { icon: '📊', title: 'Skill Gap Analysis', desc: 'Identify gaps and get actionable improvement suggestions', color: 'border-green-500/30' },
                            { icon: '💬', title: 'AI Chat Counsellor', desc: 'Get instant, context-aware career advice 24/7', color: 'border-pink-500/30' },
                            { icon: '🏫', title: 'College Finder', desc: 'Discover top Indian colleges filtered by budget and exams', color: 'border-orange-500/30' },
                            { icon: '📄', title: 'Career Report (PDF)', desc: 'Download a professional 15-page career analysis report', color: 'border-cyan-500/30' },
                            { icon: '🌍', title: 'Multilingual Support', desc: 'Available in English, Hindi, and Telugu', color: 'border-yellow-500/30' },
                            { icon: '🇮🇳', title: 'India Focused', desc: 'Government exams, ITI/Polytechnic paths, affordable courses', color: 'border-emerald-500/30' },
                            { icon: '🔒', title: 'Privacy First', desc: 'End-to-end encryption, no data sharing, private reports', color: 'border-red-500/30' },
                        ].map((feat, i) => (
                            <GlassCard key={i} className={`border-l-4 ${feat.color}`}>
                                <div className="text-3xl mb-3">{feat.icon}</div>
                                <h3 className="font-bold text-lg mb-2">{feat.title}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{feat.desc}</p>
                            </GlassCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                            <span className="gradient-text">{t('testimonials')}</span>
                        </h2>
                    </div>

                    <div className="max-w-3xl mx-auto">
                        <GlassCard className="text-center relative" hover={false}>
                            <div className="text-4xl mb-4">"</div>
                            <p className="text-lg sm:text-xl mb-6 italic text-gray-600 dark:text-gray-300 leading-relaxed">
                                {testimonials[activeTestimonial].text}
                            </p>
                            <div className="flex items-center justify-center gap-1 mb-3">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="text-yellow-400 text-lg">★</span>
                                ))}
                            </div>
                            <p className="font-semibold">{testimonials[activeTestimonial].name}</p>
                            <p className="text-sm text-gray-500">
                                {testimonials[activeTestimonial].role} • {testimonials[activeTestimonial].location}
                            </p>

                            {/* Dots */}
                            <div className="flex items-center justify-center gap-2 mt-6">
                                {testimonials.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActiveTestimonial(i)}
                                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === activeTestimonial ? 'bg-primary-500 w-8' : 'bg-gray-400/30'
                                            }`}
                                    />
                                ))}
                            </div>
                        </GlassCard>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 relative">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <GlassCard className="!p-12 relative overflow-hidden" hover={false}>
                        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/10 to-accent-600/10" />
                        <div className="relative">
                            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Find Your Dream Career?</h2>
                            <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-xl mx-auto">
                                Join thousands of students who have already discovered their perfect career path with CareerCompass AI.
                            </p>
                            <Link to="/assessment" className="btn-primary text-lg !px-10 !py-4 inline-block">
                                🚀 {t('startAssessment')} — It's Free!
                            </Link>
                        </div>
                    </GlassCard>
                </div>
            </section>

            <Footer />
        </div>
    );
}
