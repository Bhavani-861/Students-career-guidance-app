import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="relative overflow-hidden border-t border-white/10 mt-20">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary-950/20 dark:to-black/40" />
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-xl">
                                C
                            </div>
                            <span className="font-bold text-xl gradient-text">CareerCompass AI</span>
                        </div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm max-w-md leading-relaxed">
                            India's most advanced AI-powered career counselling platform. Empowering students to discover their perfect career path through psychometric assessment, AI matching, and personalized guidance.
                        </p>
                        <div className="flex gap-3 mt-4">
                            {['Twitter', 'LinkedIn', 'Instagram', 'YouTube'].map(social => (
                                <a key={social} href="#" className="w-9 h-9 rounded-lg glass flex items-center justify-center text-xs font-medium hover:bg-primary-500/20 transition-colors">
                                    {social.charAt(0)}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-gray-400">Platform</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/assessment" className="text-gray-500 hover:text-primary-400 transition-colors">{t('assessment')}</Link></li>
                            <li><Link to="/results" className="text-gray-500 hover:text-primary-400 transition-colors">{t('careerResults')}</Link></li>
                            <li><Link to="/colleges" className="text-gray-500 hover:text-primary-400 transition-colors">{t('colleges')}</Link></li>
                            <li><Link to="/chat" className="text-gray-500 hover:text-primary-400 transition-colors">{t('chat')}</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-gray-400">Resources</h3>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="text-gray-500 hover:text-primary-400 transition-colors">Government Exams</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-primary-400 transition-colors">Scholarships</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-primary-400 transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-primary-400 transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-gray-500">
                        © 2026 CareerCompass AI. All rights reserved. Made with ❤️ for Indian students.
                    </p>
                    <p className="text-xs text-gray-500">
                        🔒 Your data is encrypted and private. We never share your information.
                    </p>
                </div>
            </div>
        </footer>
    );
}
