import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { AssessmentProvider } from './context/AssessmentContext';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import AssessmentPage from './pages/AssessmentPage';
import CareerResultsPage from './pages/CareerResultsPage';
import DashboardPage from './pages/DashboardPage';
import ChatPage from './pages/ChatPage';
import CollegePage from './pages/CollegePage';
import ReportPage from './pages/ReportPage';
import AdminPage from './pages/AdminPage';

export default function App() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <LanguageProvider>
                    <AssessmentProvider>
                        <Router>
                            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-[#0f0e17] dark:to-[#1a1a2e] transition-colors duration-300">
                                <Navbar />
                                <Routes>
                                    <Route path="/" element={<LandingPage />} />
                                    <Route path="/auth" element={<AuthPage />} />
                                    <Route path="/assessment" element={<AssessmentPage />} />
                                    <Route path="/results" element={<CareerResultsPage />} />
                                    <Route path="/dashboard" element={<DashboardPage />} />
                                    <Route path="/chat" element={<ChatPage />} />
                                    <Route path="/colleges" element={<CollegePage />} />
                                    <Route path="/report" element={<ReportPage />} />
                                    <Route path="/admin" element={<AdminPage />} />
                                </Routes>
                            </div>
                        </Router>
                    </AssessmentProvider>
                </LanguageProvider>
            </AuthProvider>
        </ThemeProvider>
    );
}
