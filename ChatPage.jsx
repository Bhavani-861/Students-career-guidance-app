import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import GlassCard from '../components/GlassCard';

const careerResponses = {
    'engineering': `## Engineering vs Other Paths

| Aspect | Software Engineering | Data Science | Mechanical Engineering |
|--------|---------------------|-------------|----------------------|
| Avg Salary | ₹6-40L | ₹8-50L | ₹4-25L |
| Demand | Very High 🔥 | Very High 🔥 | Medium |
| Education | B.Tech CSE/IT | B.Tech/BSc + MS | B.Tech Mech |
| Key Skills | Coding, DSA | Python, ML, Stats | CAD, Physics |
| Top Exams | JEE Main, BITSAT | JEE, IIT JAM | JEE Main, GATE |

**My Recommendation:** If you love problem-solving and coding, go for Software Engineering. If you love math and statistics, Data Science is ideal.`,

    'data science': `## Data Science Career Path 🧪

**What is Data Science?**
Data Science combines statistics, programming, and domain expertise to extract insights from data.

**Career Roadmap:**
1. **Foundation**: Learn Python, Statistics, Linear Algebra
2. **Core Skills**: Machine Learning, Deep Learning, SQL
3. **Projects**: Build 5+ real-world projects
4. **Education**: B.Tech/BSc → MS in Data Science (recommended)

**Top Colleges in India:**
- IISc Bangalore, IIT Hyderabad, ISI Kolkata, CMI Chennai

**Salary Range:** ₹8L - ₹50L/year (experienced)
**Demand Level:** 🔥 Very High - Growing 30% year-over-year`,

    'confused': `## Feeling Confused? That's Normal! 💙

Here's what I suggest:

1. **Take the Assessment**: Our psychometric test will reveal your natural strengths
2. **Explore Career Clusters**: You don't need to pick ONE career now
3. **Talk to Professionals**: Ask people in careers that interest you
4. **Consider Your Values**: What matters most - salary, passion, stability, or impact?

**Quick Exercise:**
Write down 3 activities you enjoy doing even without being paid. These often point to your ideal career direction.

Would you like me to suggest careers based on your interests?`,

    'maths': `## Great at Maths? Amazing Options! 📐

| Career | Why It Fits | Salary Range |
|--------|-------------|-------------|
| Data Scientist | Heavy stats & ML | ₹8-50L |
| Actuary | Risk mathematics | ₹10-40L |
| Quantitative Analyst | Financial models | ₹12-60L |
| Statistician | Data analysis | ₹5-25L |
| Software Engineer | Algorithms & logic | ₹6-40L |
| Mathematician/Research | Pure/applied maths | ₹6-20L |

**Top Path:** If you enjoy both maths and computers, **Data Science** or **Quantitative Finance** are the hottest career paths right now.`,

    'government': `## Government Career Paths 🇮🇳

### Top Government Exams:

| Exam | Post | Salary | Age Limit |
|------|------|--------|-----------|
| UPSC CSE | IAS/IPS/IFS | ₹56,100+ | 21-32 yrs |
| SSC CGL | Inspector/Auditor | ₹35,400+ | 18-32 yrs |
| IBPS PO | Bank PO | ₹36,300+ | 20-30 yrs |
| APPSC | State Services | ₹40,000+ | 18-34 yrs |
| RRB | Railway Jobs | ₹25,000+ | 18-33 yrs |

**Preparation Tips:**
1. Start with NCERT books for foundation
2. Read newspapers daily (The Hindu recommended)
3. Join a test series early
4. Practice previous year papers
5. Keep 1-2 years for serious preparation`,

    default: `Thank you for your question! Let me help you with career guidance. 🎯

Here are some things I can help with:
- **Career Comparisons**: "Compare engineering vs medicine"
- **Specific Careers**: "Tell me about data science"
- **Exam Guidance**: "What government exams can I try?"
- **Skill Development**: "How to improve my coding skills"
- **College Selection**: "Best colleges for computer science"

What would you like to know more about? Feel free to ask in English, Hindi, or Telugu!`
};

function getBotResponse(message) {
    const lower = message.toLowerCase();
    if (lower.includes('engineering') || lower.includes('software') || lower.includes('compare'))
        return careerResponses['engineering'];
    if (lower.includes('data') || lower.includes('science') || lower.includes('ml') || lower.includes('ai'))
        return careerResponses['data science'];
    if (lower.includes('confus') || lower.includes('don\'t know') || lower.includes('help'))
        return careerResponses['confused'];
    if (lower.includes('math') || lower.includes('numerical') || lower.includes('calculation'))
        return careerResponses['maths'];
    if (lower.includes('government') || lower.includes('upsc') || lower.includes('ssc') || lower.includes('ias'))
        return careerResponses['government'];
    return careerResponses['default'];
}

export default function ChatPage() {
    const { t } = useLanguage();
    const [messages, setMessages] = useState([
        {
            type: 'bot',
            text: `Hello! 👋 I'm your **AI Career Counsellor**.\n\nI can help you with:\n- Career recommendations\n- College & exam guidance\n- Skill development advice\n- Career comparisons\n\nAsk me anything about your career in English, Hindi, or Telugu!`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const chatEndRef = useRef(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages, isTyping]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage = {
            type: 'user',
            text: input,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            const botResponse = {
                type: 'bot',
                text: getBotResponse(input),
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };
            setMessages(prev => [...prev, botResponse]);
            setIsTyping(false);
        }, 1500);
    };

    const quickQuestions = [
        'I am good at maths but confused',
        'Tell me about data science',
        'Government exam options',
        'Compare engineering careers',
    ];

    // Simple markdown rendering
    const renderMarkdown = (text) => {
        const lines = text.split('\n');
        let inTable = false;
        let tableRows = [];

        return lines.map((line, i) => {
            // Table
            if (line.includes('|') && line.trim().startsWith('|')) {
                if (!inTable) { inTable = true; tableRows = []; }
                if (!line.match(/^\|[\s-|]+$/)) { // Skip separator
                    tableRows.push(line);
                }
                // Check if next line continues table
                const nextLine = lines[i + 1];
                if (!nextLine || !nextLine.includes('|')) {
                    inTable = false;
                    const headers = tableRows[0]?.split('|').filter(c => c.trim());
                    const rows = tableRows.slice(1).map(r => r.split('|').filter(c => c.trim()));
                    return (
                        <div key={i} className="overflow-x-auto my-3">
                            <table className="w-full text-xs border-collapse">
                                <thead>
                                    <tr>{headers?.map((h, j) => <th key={j} className="px-3 py-2 text-left bg-white/5 text-primary-300 font-semibold border-b border-white/10">{h.trim()}</th>)}</tr>
                                </thead>
                                <tbody>
                                    {rows.map((row, ri) => (
                                        <tr key={ri} className="border-b border-white/5 hover:bg-white/5">
                                            {row.map((cell, ci) => <td key={ci} className="px-3 py-2 text-gray-300">{cell.trim()}</td>)}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    );
                }
                return null;
            }

            // Headers
            if (line.startsWith('## ')) return <h3 key={i} className="font-bold text-white text-base mt-3 mb-2">{line.replace('## ', '')}</h3>;
            if (line.startsWith('### ')) return <h4 key={i} className="font-bold text-white text-sm mt-2 mb-1">{line.replace('### ', '')}</h4>;

            // Bold
            let content = line;
            const parts = content.split(/\*\*(.*?)\*\*/g);
            const rendered = parts.map((part, j) => j % 2 === 1 ? <strong key={j} className="text-white font-semibold">{part}</strong> : part);

            // List
            if (line.match(/^\d+\./)) return <li key={i} className="text-gray-300 text-sm ml-4 list-decimal mb-1">{rendered}</li>;
            if (line.startsWith('- ')) return <li key={i} className="text-gray-300 text-sm ml-4 list-disc mb-1">{parts.map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part.replace('- ', ''))}</li>;

            // Empty
            if (!line.trim()) return <br key={i} />;

            return <p key={i} className="text-gray-300 text-sm mb-1">{rendered}</p>;
        });
    };

    return (
        <div className="min-h-screen pt-20 pb-4 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-[#1a1040] to-accent-950" />

            <div className="relative z-10 max-w-4xl mx-auto px-4 h-[calc(100vh-6rem)] flex flex-col">
                {/* Header */}
                <div className="flex items-center gap-4 py-4 border-b border-white/10">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-lg">
                        🤖
                    </div>
                    <div>
                        <h1 className="font-bold text-white">{t('chatTitle')}</h1>
                        <p className="text-xs text-green-400 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                            Online • Context-aware • Multilingual
                        </p>
                    </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto py-4 space-y-4 scrollbar-thin">
                    {messages.map((msg, i) => (
                        <div key={i} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
                            <div className={`max-w-[85%] sm:max-w-[75%] px-4 py-3 ${msg.type === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'
                                }`}>
                                <div>{msg.type === 'bot' ? renderMarkdown(msg.text) : <p className="text-sm">{msg.text}</p>}</div>
                                <p className={`text-[10px] mt-1 ${msg.type === 'user' ? 'text-white/60' : 'text-gray-500'}`}>{msg.time}</p>
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex justify-start animate-fade-in">
                            <div className="chat-bubble-bot px-4 py-3">
                                <div className="typing-indicator">
                                    <span></span><span></span><span></span>
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={chatEndRef} />
                </div>

                {/* Quick Questions */}
                {messages.length <= 1 && (
                    <div className="flex flex-wrap gap-2 py-2">
                        {quickQuestions.map((q, i) => (
                            <button
                                key={i}
                                onClick={() => { setInput(q); }}
                                className="text-xs px-3 py-1.5 rounded-full glass text-gray-300 hover:bg-primary-500/20 hover:text-primary-300 transition-colors"
                            >
                                {q}
                            </button>
                        ))}
                    </div>
                )}

                {/* Input */}
                <div className="py-3 border-t border-white/10">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && handleSend()}
                            placeholder={t('chatPlaceholder')}
                            className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim()}
                            className="btn-primary !px-6 !py-3 disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            {t('send')} →
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
