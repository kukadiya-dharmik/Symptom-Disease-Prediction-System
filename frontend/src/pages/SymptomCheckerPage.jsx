import React, { useState, useRef } from 'react';
import { Activity } from 'lucide-react';
import SymptomInput from '../components/SymptomInput';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import ResultCard from '../components/ResultCard';
import { predictDisease } from '../services/api';
import { saveToHistory } from '../utils/localStorage';
import AnimatedBackground from '../components/AnimatedBackground';

const SymptomCheckerPage = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const resultsRef = useRef(null);

    const handleAnalyze = async (symptomText) => {
        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const data = await predictDisease(symptomText, null); // null = no location for now
            setResult(data);

            // Save to history
            saveToHistory(data);

            // Scroll to results
            setTimeout(() => {
                resultsRef.current?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }, 100);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRetry = () => {
        setError(null);
        setResult(null);
    };

    return (
        <div className="min-h-screen bg-gradient-main relative overflow-hidden">
            {/* Animated Background Blobs */}
            <AnimatedBackground />

            <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl relative z-10">

                {/* Page Header */}
                <header className="text-center mb-10 md:mb-14 animate-fadeIn">
                    <div className="flex items-center justify-center gap-4 mb-4">
                        <Activity className="w-12 h-12 md:w-16 md:h-16 text-primary-blue animate-pulse-slow" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-primary-blue via-accent-teal to-secondary-green bg-clip-text text-transparent tracking-tight mb-4">
                        Symptom Analysis
                    </h1>
                    <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Describe your symptoms in plain language and let our AI analyze them for potential conditions
                    </p>
                </header>

                {/* Input Section */}
                <section className="mb-8">
                    <SymptomInput onAnalyze={handleAnalyze} isLoading={isLoading} />
                </section>

                {/* Results Section */}
                <section ref={resultsRef}>
                    {isLoading && <LoadingState />}

                    {error && !isLoading && (
                        <ErrorState error={error} onRetry={handleRetry} />
                    )}

                    {result && !isLoading && !error && (
                        <ResultCard result={result} />
                    )}
                </section>
            </div>
        </div>
    );
};

export default SymptomCheckerPage;
