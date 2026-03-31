import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const languages = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'hi', label: 'हिन्दी', flag: '🇮🇳' },
    { code: 'te', label: 'తెలుగు', flag: '🇮🇳' },
];

export default function Navbar() {
    const { darkMode, toggleTheme } = useTheme();
    const { user, logout, isAuthenticated } = useAuth();
    const { language, changeLanguage, t } = useLanguage();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [langOpen, setLangOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { path: '/', label: t('home') },
        { path: '/assessment', label: t('assessment') },
        { path: '/results', label: t('careerResults') },
        { path: '/dashboard', label: t('dashboard') },
        { path: '/chat', label: t('chat') },
        { path: '/colleges', label: t('colleges') },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-lg transform group-hover:rotate-12 transition-transform">
                            C
                        </div>
                        <span className="font-bold text-lg gradient-text hidden sm:block">
                            CareerCompass AI
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map(link => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive(link.path)
                                        ? 'bg-primary-500/20 text-primary-400'
                                        : 'text-gray-600 dark:text-gray-300 hover:bg-white/10 hover:text-primary-400'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Right Side */}
                    <div className="flex items-center gap-2">
                        {/* Language Selector */}
                        <div className="relative">
                            <button
                                onClick={() => setLangOpen(!langOpen)}
                                className="p-2 rounded-lg hover:bg-white/10 transition-colors text-sm"
                            >
                                {languages.find(l => l.code === language)?.flag} {language.toUpperCase()}
                            </button>
                            {langOpen && (
                                <div className="absolute right-0 mt-2 w-40 glass-card rounded-xl overflow-hidden animate-scale-in">
                                    {languages.map(lang => (
                                        <button
                                            key={lang.code}
                                            onClick={() => { changeLanguage(lang.code); setLangOpen(false); }}
                                            className={`w-full px-4 py-2.5 text-left text-sm hover:bg-primary-500/10 transition-colors flex items-center gap-2 ${language === lang.code ? 'bg-primary-500/20 text-primary-400' : ''
                                                }`}
                                        >
                                            <span>{lang.flag}</span>
                                            <span>{lang.label}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg hover:bg-white/10 transition-all duration-300"
                            aria-label="Toggle theme"
                        >
                            {darkMode ? (
                                <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                                </svg>
                            ) : (
                                <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                                </svg>
                            )}
                        </button>

                        {/* Auth */}
                        {isAuthenticated ? (
                            <div className="relative">
                                <button
                                    onClick={() => setProfileOpen(!profileOpen)}
                                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-white/10 transition-colors"
                                >
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-sm font-bold">
                                        {user?.name?.charAt(0) || 'U'}
                                    </div>
                                    <span className="hidden sm:block text-sm font-medium">{user?.name?.split(' ')[0]}</span>
                                </button>
                                {profileOpen && (
                                    <div className="absolute right-0 mt-2 w-48 glass-card rounded-xl overflow-hidden animate-scale-in">
                                        <div className="px-4 py-3 border-b border-white/10">
                                            <p className="text-sm font-medium">{user?.name}</p>
                                            <p className="text-xs text-gray-400">{user?.role}</p>
                                        </div>
                                        <Link to="/dashboard" className="block px-4 py-2.5 text-sm hover:bg-primary-500/10" onClick={() => setProfileOpen(false)}>
                                            {t('dashboard')}
                                        </Link>
                                        <Link to="/report" className="block px-4 py-2.5 text-sm hover:bg-primary-500/10" onClick={() => setProfileOpen(false)}>
                                            {t('report')}
                                        </Link>
                                        {user?.role === 'School Admin' && (
                                            <Link to="/admin" className="block px-4 py-2.5 text-sm hover:bg-primary-500/10" onClick={() => setProfileOpen(false)}>
                                                {t('admin')}
                                            </Link>
                                        )}
                                        <button
                                            onClick={() => { logout(); setProfileOpen(false); }}
                                            className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10"
                                        >
                                            {t('logout')}
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link
                                to="/auth"
                                className="btn-primary text-sm !py-2 !px-4"
                            >
                                {t('login')}
                            </Link>
                        )}

                        {/* Mobile menu button */}
                        <button
                            className="lg:hidden p-2 rounded-lg hover:bg-white/10"
                            onClick={() => setMobileOpen(!mobileOpen)}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {mobileOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="lg:hidden glass border-t border-white/10 animate-slide-down">
                    <div className="px-4 py-3 space-y-1">
                        {navLinks.map(link => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setMobileOpen(false)}
                                className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive(link.path)
                                        ? 'bg-primary-500/20 text-primary-400'
                                        : 'hover:bg-white/10'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}
