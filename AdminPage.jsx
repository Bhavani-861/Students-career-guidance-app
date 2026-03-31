import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import GlassCard from '../components/GlassCard';
import { getAllCareers } from '../utils/careerMatcher';

const tabs = [
    { id: 'careers', label: 'Manage Careers', icon: '🎯' },
    { id: 'exams', label: 'Manage Exams', icon: '📝' },
    { id: 'colleges', label: 'Manage Colleges', icon: '🏫' },
    { id: 'analytics', label: 'Analytics', icon: '📊' },
    { id: 'users', label: 'User Progress', icon: '👥' },
    { id: 'reports', label: 'Reports', icon: '📄' },
];

const mockUsers = [
    { id: 1, name: 'Priya Sharma', email: 'priya@test.com', role: 'Student', stream: 'MPC', assessment: true, topCareer: 'Software Engineer', score: 92 },
    { id: 2, name: 'Rahul Verma', email: 'rahul@test.com', role: 'Student', stream: 'BiPC', assessment: true, topCareer: 'Doctor (MBBS)', score: 88 },
    { id: 3, name: 'Anjali Reddy', email: 'anjali@test.com', role: 'Student', stream: 'CEC', assessment: false, topCareer: '-', score: 0 },
    { id: 4, name: 'Karthik Kumar', email: 'karthik@test.com', role: 'Student', stream: 'MPC', assessment: true, topCareer: 'Data Scientist', score: 95 },
    { id: 5, name: 'Fatima Khan', email: 'fatima@test.com', role: 'Parent', stream: '-', assessment: false, topCareer: '-', score: 0 },
];

const mockExams = [
    { id: 1, name: 'JEE Main', type: 'Engineering', date: 'Apr 2026', applications: 1200000 },
    { id: 2, name: 'NEET UG', type: 'Medical', date: 'May 2026', applications: 1800000 },
    { id: 3, name: 'CLAT', type: 'Law', date: 'Dec 2026', applications: 70000 },
    { id: 4, name: 'CAT', type: 'Management', date: 'Nov 2026', applications: 250000 },
    { id: 5, name: 'UPSC CSE', type: 'Government', date: 'Jun 2026', applications: 1000000 },
    { id: 6, name: 'GATE', type: 'Engineering PG', date: 'Feb 2026', applications: 900000 },
];

export default function AdminPage() {
    const { t } = useLanguage();
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('analytics');
    const careers = getAllCareers();

    return (
        <div className="min-h-screen pt-24 pb-12 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-[#1a1040] to-accent-950" />
            <div className="relative z-10 max-w-7xl mx-auto px-4">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">{t('admin')} Panel</h1>
                    <p className="text-gray-400">Manage platform content and view analytics</p>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab.id
                                    ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                                    : 'text-gray-400 glass hover:bg-white/10'
                                }`}
                        >
                            <span>{tab.icon}</span>
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </div>

                {/* Analytics Tab */}
                {activeTab === 'analytics' && (
                    <div className="page-enter space-y-6">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {[
                                { label: 'Total Users', value: '2,847', change: '+12%', icon: '👥', color: 'from-blue-500 to-cyan-500' },
                                { label: 'Assessments', value: '1,923', change: '+8%', icon: '📋', color: 'from-purple-500 to-pink-500' },
                                { label: 'Reports Generated', value: '856', change: '+15%', icon: '📄', color: 'from-green-500 to-emerald-500' },
                                { label: 'Active Today', value: '143', change: '+3%', icon: '🔥', color: 'from-orange-500 to-red-500' },
                            ].map((stat, i) => (
                                <GlassCard key={i} className="!p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-2xl">{stat.icon}</span>
                                        <span className="text-xs text-green-400">{stat.change}</span>
                                    </div>
                                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                                    <div className="text-xs text-gray-400">{stat.label}</div>
                                </GlassCard>
                            ))}
                        </div>

                        {/* Charts placeholder */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <GlassCard hover={false}>
                                <h3 className="font-bold text-white mb-4">📊 User Growth (Monthly)</h3>
                                <div className="flex items-end gap-2 h-40">
                                    {[30, 45, 55, 62, 70, 78, 85, 90, 95, 88, 92, 100].map((val, i) => (
                                        <div key={i} className="flex-1 flex flex-col items-center gap-1">
                                            <div
                                                className="w-full rounded-t bg-gradient-to-t from-primary-500 to-accent-500 transition-all duration-500"
                                                style={{ height: `${val}%` }}
                                            />
                                            <span className="text-[9px] text-gray-500">{['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][i]}</span>
                                        </div>
                                    ))}
                                </div>
                            </GlassCard>

                            <GlassCard hover={false}>
                                <h3 className="font-bold text-white mb-4">🎯 Popular Career Choices</h3>
                                <div className="space-y-3">
                                    {[
                                        { career: 'Software Engineer', pct: 28 },
                                        { career: 'Data Scientist', pct: 22 },
                                        { career: 'Doctor (MBBS)', pct: 18 },
                                        { career: 'Chartered Accountant', pct: 12 },
                                        { career: 'Civil Services', pct: 10 },
                                        { career: 'Other', pct: 10 },
                                    ].map((item, i) => (
                                        <div key={i}>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-gray-300">{item.career}</span>
                                                <span className="text-primary-300">{item.pct}%</span>
                                            </div>
                                            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                                <div className="h-full progress-fill rounded-full" style={{ width: `${item.pct}%` }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </GlassCard>
                        </div>

                        <GlassCard hover={false}>
                            <h3 className="font-bold text-white mb-4">📈 Stream Distribution</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {[
                                    { stream: 'MPC', count: 845, pct: 30 },
                                    { stream: 'BiPC', count: 620, pct: 22 },
                                    { stream: 'CEC', count: 450, pct: 16 },
                                    { stream: 'Computer Science', count: 380, pct: 13 },
                                    { stream: 'Arts', count: 220, pct: 8 },
                                    { stream: 'Diploma/ITI', count: 180, pct: 6 },
                                    { stream: 'MEC', count: 102, pct: 4 },
                                    { stream: 'Other', count: 50, pct: 2 },
                                ].map((item, i) => (
                                    <div key={i} className="bg-white/5 rounded-lg p-3 text-center">
                                        <div className="text-lg font-bold gradient-text">{item.pct}%</div>
                                        <div className="text-sm text-white">{item.stream}</div>
                                        <div className="text-xs text-gray-500">{item.count} users</div>
                                    </div>
                                ))}
                            </div>
                        </GlassCard>
                    </div>
                )}

                {/* Careers Tab */}
                {activeTab === 'careers' && (
                    <div className="page-enter space-y-4">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-white">Careers ({careers.length})</h2>
                            <button className="btn-primary text-sm !py-2">+ Add Career</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-white/10">
                                        <th className="text-left py-3 px-4 text-gray-400 font-medium">Career</th>
                                        <th className="text-left py-3 px-4 text-gray-400 font-medium">Cluster</th>
                                        <th className="text-left py-3 px-4 text-gray-400 font-medium">Demand</th>
                                        <th className="text-left py-3 px-4 text-gray-400 font-medium">Salary</th>
                                        <th className="text-left py-3 px-4 text-gray-400 font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {careers.map(career => (
                                        <tr key={career.id} className="border-b border-white/5 hover:bg-white/5">
                                            <td className="py-3 px-4 text-white font-medium">{career.title}</td>
                                            <td className="py-3 px-4 text-gray-300">{career.cluster}</td>
                                            <td className="py-3 px-4"><span className={`px-2 py-0.5 text-xs rounded-full ${career.demand === 'Very High' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>{career.demand}</span></td>
                                            <td className="py-3 px-4 text-gray-300">{career.salary}</td>
                                            <td className="py-3 px-4">
                                                <button className="text-primary-400 text-xs hover:underline mr-2">Edit</button>
                                                <button className="text-red-400 text-xs hover:underline">Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Exams Tab */}
                {activeTab === 'exams' && (
                    <div className="page-enter space-y-4">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-white">Exams ({mockExams.length})</h2>
                            <button className="btn-primary text-sm !py-2">+ Add Exam</button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {mockExams.map(exam => (
                                <GlassCard key={exam.id}>
                                    <h3 className="font-bold text-white mb-2">{exam.name}</h3>
                                    <div className="space-y-1 text-sm text-gray-400">
                                        <p>📌 Type: {exam.type}</p>
                                        <p>📅 Date: {exam.date}</p>
                                        <p>👥 Applications: {exam.applications.toLocaleString()}</p>
                                    </div>
                                    <div className="flex gap-2 mt-3">
                                        <button className="text-xs text-primary-400 hover:underline">Edit</button>
                                        <button className="text-xs text-red-400 hover:underline">Delete</button>
                                    </div>
                                </GlassCard>
                            ))}
                        </div>
                    </div>
                )}

                {/* Colleges Tab */}
                {activeTab === 'colleges' && (
                    <div className="page-enter space-y-4">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-white">Colleges</h2>
                            <button className="btn-primary text-sm !py-2">+ Add College</button>
                        </div>
                        <GlassCard hover={false} className="text-center !py-8">
                            <p className="text-gray-400">Manage colleges from the College Recommendations page.</p>
                            <p className="text-gray-500 text-sm mt-2">CRUD operations available via backend API.</p>
                        </GlassCard>
                    </div>
                )}

                {/* Users Tab */}
                {activeTab === 'users' && (
                    <div className="page-enter space-y-4">
                        <h2 className="text-xl font-bold text-white mb-4">User Progress ({mockUsers.length})</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-white/10">
                                        <th className="text-left py-3 px-4 text-gray-400 font-medium">Name</th>
                                        <th className="text-left py-3 px-4 text-gray-400 font-medium">Role</th>
                                        <th className="text-left py-3 px-4 text-gray-400 font-medium">Stream</th>
                                        <th className="text-left py-3 px-4 text-gray-400 font-medium">Assessment</th>
                                        <th className="text-left py-3 px-4 text-gray-400 font-medium">Top Career</th>
                                        <th className="text-left py-3 px-4 text-gray-400 font-medium">Score</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {mockUsers.map(u => (
                                        <tr key={u.id} className="border-b border-white/5 hover:bg-white/5">
                                            <td className="py-3 px-4">
                                                <div className="text-white font-medium">{u.name}</div>
                                                <div className="text-xs text-gray-500">{u.email}</div>
                                            </td>
                                            <td className="py-3 px-4 text-gray-300">{u.role}</td>
                                            <td className="py-3 px-4 text-gray-300">{u.stream}</td>
                                            <td className="py-3 px-4">
                                                <span className={`px-2 py-0.5 text-xs rounded-full ${u.assessment ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                                    {u.assessment ? '✓ Done' : '⏳ Pending'}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4 text-gray-300">{u.topCareer}</td>
                                            <td className="py-3 px-4 font-bold gradient-text">{u.score > 0 ? u.score + '%' : '-'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Reports Tab */}
                {activeTab === 'reports' && (
                    <div className="page-enter space-y-4">
                        <h2 className="text-xl font-bold text-white mb-4">Generated Reports</h2>
                        <GlassCard hover={false}>
                            <div className="flex items-center justify-between py-3 border-b border-white/10">
                                <div>
                                    <p className="text-white font-medium">Platform Analytics Report</p>
                                    <p className="text-xs text-gray-400">Monthly summary - February 2026</p>
                                </div>
                                <button className="text-sm text-primary-400 hover:underline">Download</button>
                            </div>
                            <div className="flex items-center justify-between py-3 border-b border-white/10">
                                <div>
                                    <p className="text-white font-medium">User Assessment Summary</p>
                                    <p className="text-xs text-gray-400">All users - Q1 2026</p>
                                </div>
                                <button className="text-sm text-primary-400 hover:underline">Download</button>
                            </div>
                            <div className="flex items-center justify-between py-3">
                                <div>
                                    <p className="text-white font-medium">Career Trend Analysis</p>
                                    <p className="text-xs text-gray-400">Industry report - 2026</p>
                                </div>
                                <button className="text-sm text-primary-400 hover:underline">Download</button>
                            </div>
                        </GlassCard>
                    </div>
                )}
            </div>
        </div>
    );
}
