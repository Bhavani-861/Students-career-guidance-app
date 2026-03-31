import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import GlassCard from '../components/GlassCard';

const roles = [
    { id: 'Student', icon: '🎓', color: 'from-blue-500 to-cyan-500' },
    { id: 'Parent', icon: '👨‍👩‍👧', color: 'from-green-500 to-emerald-500' },
    { id: 'Counsellor', icon: '🧑‍💼', color: 'from-purple-500 to-pink-500' },
    { id: 'School Admin', icon: '🏫', color: 'from-orange-500 to-red-500' },
];

export default function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Student' });
    const [errors, setErrors] = useState({});
    const { login, signup } = useAuth();
    const { t } = useLanguage();
    const navigate = useNavigate();

    const validate = () => {
        const errs = {};
        if (!isLogin && !formData.name.trim()) errs.name = 'Name is required';
        if (!formData.email.trim()) errs.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Invalid email format';
        if (!formData.password.trim()) errs.password = 'Password is required';
        else if (formData.password.length < 6) errs.password = 'Minimum 6 characters';
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        if (isLogin) {
            login({ name: formData.email.split('@')[0], email: formData.email, role: 'Student' });
        } else {
            signup(formData);
        }
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-[#1a1040] to-accent-950" />
            <div className="blob blob-1" />
            <div className="blob blob-2" />

            <div className="relative z-10 w-full max-w-md mx-4">
                <GlassCard className="!p-8" hover={false}>
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                            C
                        </div>
                        <h1 className="text-2xl font-bold text-white">
                            {isLogin ? t('welcomeBack') : t('createAccount')}
                        </h1>
                        <p className="text-gray-400 text-sm mt-1">
                            {isLogin ? 'Sign in to continue your career journey' : 'Start your career discovery today'}
                        </p>
                    </div>

                    {/* Google Login */}
                    <button className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition-colors mb-6 text-white">
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        {t('googleLogin')}
                    </button>

                    <div className="flex items-center gap-4 mb-6">
                        <div className="flex-1 h-px bg-white/10" />
                        <span className="text-xs text-gray-500">OR</span>
                        <div className="flex-1 h-px bg-white/10" />
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {!isLogin && (
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1.5">{t('fullName')}</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                                    placeholder="Enter your full name"
                                />
                                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1.5">{t('email')}</label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                                placeholder="you@example.com"
                            />
                            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1.5">{t('password')}</label>
                            <input
                                type="password"
                                value={formData.password}
                                onChange={e => setFormData({ ...formData, password: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                                placeholder="••••••••"
                            />
                            {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
                        </div>

                        {/* Role Selection */}
                        {!isLogin && (
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">{t('selectRole')}</label>
                                <div className="grid grid-cols-2 gap-2">
                                    {roles.map(role => (
                                        <button
                                            key={role.id}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, role: role.id })}
                                            className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200 ${formData.role === role.id
                                                    ? 'border-primary-500 bg-primary-500/20 text-primary-300'
                                                    : 'border-white/10 text-gray-400 hover:border-white/20'
                                                }`}
                                        >
                                            <span>{role.icon}</span>
                                            <span>{t(role.id.toLowerCase().replace(' ', ''))}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <button type="submit" className="btn-primary w-full !py-3 text-lg mt-4">
                            {isLogin ? t('login') : t('signup')}
                        </button>
                    </form>

                    {/* Toggle */}
                    <div className="text-center mt-6">
                        <p className="text-gray-400 text-sm">
                            {isLogin ? t('noAccount') : t('haveAccount')}{' '}
                            <button
                                onClick={() => { setIsLogin(!isLogin); setErrors({}); }}
                                className="text-primary-400 font-medium hover:underline"
                            >
                                {isLogin ? t('signup') : t('login')}
                            </button>
                        </p>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
}
