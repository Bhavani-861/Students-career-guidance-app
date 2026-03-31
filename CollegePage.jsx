import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import GlassCard from '../components/GlassCard';

const collegesData = [
    { id: 1, name: 'IIT Bombay', location: 'Mumbai, Maharashtra', type: 'Engineering', ranking: 1, fees: 250000, rating: 4.9, exams: ['JEE Advanced'], courses: ['B.Tech', 'M.Tech', 'PhD'], image: '🏛️', established: 1958 },
    { id: 2, name: 'IIT Delhi', location: 'New Delhi', type: 'Engineering', ranking: 2, fees: 250000, rating: 4.9, exams: ['JEE Advanced'], courses: ['B.Tech', 'M.Tech'], image: '🏛️', established: 1961 },
    { id: 3, name: 'IIT Madras', location: 'Chennai, Tamil Nadu', type: 'Engineering', ranking: 3, fees: 250000, rating: 4.8, exams: ['JEE Advanced'], courses: ['B.Tech', 'M.Tech', 'PhD'], image: '🏛️', established: 1959 },
    { id: 4, name: 'AIIMS Delhi', location: 'New Delhi', type: 'Medical', ranking: 1, fees: 6325, rating: 4.9, exams: ['NEET UG'], courses: ['MBBS', 'MD', 'MS'], image: '🏥', established: 1956 },
    { id: 5, name: 'NIT Trichy', location: 'Tiruchirappalli, Tamil Nadu', type: 'Engineering', ranking: 10, fees: 175000, rating: 4.6, exams: ['JEE Main'], courses: ['B.Tech', 'M.Tech'], image: '🏫', established: 1964 },
    { id: 6, name: 'BITS Pilani', location: 'Pilani, Rajasthan', type: 'Engineering', ranking: 8, fees: 500000, rating: 4.7, exams: ['BITSAT'], courses: ['B.E.', 'M.E.', 'PhD'], image: '🏫', established: 1964 },
    { id: 7, name: 'SRCC Delhi', location: 'New Delhi', type: 'Commerce', ranking: 1, fees: 45000, rating: 4.8, exams: ['CUET'], courses: ['B.Com', 'M.Com'], image: '📊', established: 1926 },
    { id: 8, name: 'NLSIU Bangalore', location: 'Bangalore, Karnataka', type: 'Law', ranking: 1, fees: 300000, rating: 4.8, exams: ['CLAT'], courses: ['BA LLB', 'LLM'], image: '⚖️', established: 1987 },
    { id: 9, name: 'NID Ahmedabad', location: 'Ahmedabad, Gujarat', type: 'Design', ranking: 1, fees: 400000, rating: 4.7, exams: ['NID DAT'], courses: ['BDes', 'MDes'], image: '🎨', established: 1961 },
    { id: 10, name: 'NIFT Delhi', location: 'New Delhi', type: 'Design', ranking: 2, fees: 300000, rating: 4.6, exams: ['NIFT Entrance'], courses: ['BDes', 'BFTech'], image: '👗', established: 1986 },
    { id: 11, name: 'IISc Bangalore', location: 'Bangalore, Karnataka', type: 'Research', ranking: 1, fees: 35000, rating: 4.9, exams: ['IIT JAM', 'GATE'], courses: ['BS', 'MS', 'PhD'], image: '🔬', established: 1909 },
    { id: 12, name: 'CMC Vellore', location: 'Vellore, Tamil Nadu', type: 'Medical', ranking: 3, fees: 70000, rating: 4.8, exams: ['NEET UG'], courses: ['MBBS', 'MD'], image: '🏥', established: 1900 },
    { id: 13, name: 'IIM Ahmedabad', location: 'Ahmedabad, Gujarat', type: 'Management', ranking: 1, fees: 2500000, rating: 4.9, exams: ['CAT'], courses: ['MBA', 'PhD'], image: '💼', established: 1961 },
    { id: 14, name: 'VIT Vellore', location: 'Vellore, Tamil Nadu', type: 'Engineering', ranking: 15, fees: 300000, rating: 4.4, exams: ['VITEEE'], courses: ['B.Tech', 'M.Tech'], image: '🏫', established: 1984 },
    { id: 15, name: 'Christ University', location: 'Bangalore, Karnataka', type: 'Arts & Science', ranking: 12, fees: 120000, rating: 4.5, exams: ['CUET', 'Own Exam'], courses: ['BA', 'BSc', 'BBA'], image: '📚', established: 1969 },
    { id: 16, name: 'Govt Polytechnic', location: 'Various Locations', type: 'Polytechnic', ranking: 0, fees: 15000, rating: 3.8, exams: ['State CET'], courses: ['Diploma Engineering'], image: '🔧', established: 1950 },
    { id: 17, name: 'Govt ITI', location: 'Various Locations', type: 'ITI', ranking: 0, fees: 5000, rating: 3.5, exams: ['State ITI Entrance'], courses: ['ITI Trades'], image: '⚙️', established: 1950 },
];

const types = ['All', 'Engineering', 'Medical', 'Commerce', 'Law', 'Design', 'Management', 'Research', 'Polytechnic', 'ITI', 'Arts & Science'];

export default function CollegePage() {
    const { t } = useLanguage();
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');
    const [maxBudget, setMaxBudget] = useState(3000000);
    const [sortBy, setSortBy] = useState('ranking');

    const filtered = collegesData
        .filter(c => {
            if (typeFilter !== 'All' && c.type !== typeFilter) return false;
            if (c.fees > maxBudget) return false;
            if (search && !c.name.toLowerCase().includes(search.toLowerCase()) &&
                !c.location.toLowerCase().includes(search.toLowerCase())) return false;
            return true;
        })
        .sort((a, b) => {
            if (sortBy === 'ranking') return a.ranking - b.ranking;
            if (sortBy === 'fees-low') return a.fees - b.fees;
            if (sortBy === 'fees-high') return b.fees - a.fees;
            if (sortBy === 'rating') return b.rating - a.rating;
            return 0;
        });

    return (
        <div className="min-h-screen pt-24 pb-12 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-[#1a1040] to-accent-950" />
            <div className="blob blob-1 opacity-10" />

            <div className="relative z-10 max-w-7xl mx-auto px-4">
                <div className="text-center mb-10">
                    <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">{t('collegeRecommendations')}</h1>
                    <p className="text-gray-400">Find the best Indian colleges based on your career goals and budget</p>
                </div>

                {/* Filters */}
                <GlassCard className="mb-8" hover={false}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* Search */}
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Search</label>
                            <input
                                type="text"
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="College name or city..."
                                className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-primary-500"
                            />
                        </div>

                        {/* Type Filter */}
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Type</label>
                            <select
                                value={typeFilter}
                                onChange={e => setTypeFilter(e.target.value)}
                                className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500"
                            >
                                {types.map(t => <option key={t} value={t} className="bg-gray-900">{t}</option>)}
                            </select>
                        </div>

                        {/* Budget */}
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">
                                {t('filterByBudget')}: ₹{maxBudget.toLocaleString()}/yr
                            </label>
                            <input
                                type="range"
                                min={5000}
                                max={3000000}
                                step={5000}
                                value={maxBudget}
                                onChange={e => setMaxBudget(Number(e.target.value))}
                                className="w-full accent-primary-500"
                            />
                            <div className="flex justify-between text-[10px] text-gray-500">
                                <span>₹5K</span><span>₹30L</span>
                            </div>
                        </div>

                        {/* Sort */}
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Sort By</label>
                            <select
                                value={sortBy}
                                onChange={e => setSortBy(e.target.value)}
                                className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500"
                            >
                                <option value="ranking" className="bg-gray-900">Ranking</option>
                                <option value="fees-low" className="bg-gray-900">Fees (Low to High)</option>
                                <option value="fees-high" className="bg-gray-900">Fees (High to Low)</option>
                                <option value="rating" className="bg-gray-900">Rating</option>
                            </select>
                        </div>
                    </div>
                </GlassCard>

                {/* Results count */}
                <p className="text-sm text-gray-400 mb-4">{filtered.length} colleges found</p>

                {/* College Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filtered.map(college => (
                        <GlassCard key={college.id}>
                            <div className="flex items-start gap-3 mb-4">
                                <div className="text-3xl">{college.image}</div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-white text-sm">{college.name}</h3>
                                    <p className="text-xs text-gray-400 flex items-center gap-1">📍 {college.location}</p>
                                </div>
                                {college.ranking > 0 && (
                                    <div className="text-center">
                                        <div className="text-lg font-bold gradient-text">#{college.ranking}</div>
                                        <div className="text-[10px] text-gray-500">{t('ranking')}</div>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-2 mb-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">💰 {t('fees')}</span>
                                    <span className="text-white font-medium">₹{college.fees.toLocaleString()}/yr</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">⭐ Rating</span>
                                    <span className="text-yellow-400">{college.rating}/5.0</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">🏷️ Type</span>
                                    <span className="text-primary-300">{college.type}</span>
                                </div>
                            </div>

                            <div className="mb-3">
                                <p className="text-xs text-gray-500 mb-1">{t('admissionExams')}</p>
                                <div className="flex flex-wrap gap-1">
                                    {college.exams.map(exam => (
                                        <span key={exam} className="text-xs px-2 py-0.5 rounded-full bg-primary-500/20 text-primary-300">{exam}</span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500 mb-1">Courses</p>
                                <div className="flex flex-wrap gap-1">
                                    {college.courses.map(c => (
                                        <span key={c} className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-gray-300">{c}</span>
                                    ))}
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <GlassCard className="text-center !py-12" hover={false}>
                        <div className="text-5xl mb-4">🔍</div>
                        <h3 className="text-xl font-bold text-white mb-2">No colleges match your filters</h3>
                        <p className="text-gray-400">Try adjusting your budget or type filter</p>
                    </GlassCard>
                )}
            </div>
        </div>
    );
}
