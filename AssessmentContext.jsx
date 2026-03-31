import React, { createContext, useContext, useState } from 'react';

const AssessmentContext = createContext();

export function AssessmentProvider({ children }) {
    const [currentSection, setCurrentSection] = useState(0);
    const [answers, setAnswers] = useState({
        interest: [],
        personality: [],
        aptitude: [],
        skills: [],
    });
    const [results, setResults] = useState(null);
    const [isComplete, setIsComplete] = useState(false);
    const [timerEnabled, setTimerEnabled] = useState(false);

    const sections = ['interest', 'personality', 'aptitude', 'skills'];

    const saveAnswer = (section, questionIndex, answer) => {
        setAnswers(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [questionIndex]: answer,
            },
        }));
    };

    const nextSection = () => {
        if (currentSection < sections.length - 1) {
            setCurrentSection(prev => prev + 1);
        }
    };

    const prevSection = () => {
        if (currentSection > 0) {
            setCurrentSection(prev => prev - 1);
        }
    };

    const completeAssessment = (calculatedResults) => {
        setResults(calculatedResults);
        setIsComplete(true);
    };

    const resetAssessment = () => {
        setCurrentSection(0);
        setAnswers({ interest: [], personality: [], aptitude: [], skills: [] });
        setResults(null);
        setIsComplete(false);
    };

    const getProgress = () => {
        const totalAnswered = Object.values(answers).reduce(
            (sum, section) => sum + Object.keys(section).length, 0
        );
        return totalAnswered;
    };

    return (
        <AssessmentContext.Provider value={{
            currentSection,
            setCurrentSection,
            answers,
            saveAnswer,
            results,
            isComplete,
            completeAssessment,
            resetAssessment,
            nextSection,
            prevSection,
            sections,
            getProgress,
            timerEnabled,
            setTimerEnabled,
        }}>
            {children}
        </AssessmentContext.Provider>
    );
}

export const useAssessment = () => useContext(AssessmentContext);
