/**
 * LoadingState Component
 * Shows animated loading indicator during analysis with premium effects
 */
import React from 'react';
import { Activity, Brain, Sparkles } from 'lucide-react';

const LoadingState = () => {
    return (
        <div className="bg-gradient-card backdrop-blur-sm rounded-3xl shadow-premium p-10 md:p-16 text-center animate-scaleIn relative overflow-hidden">
            {/* Pulse background effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/5 to-secondary-green/5 animate-pulse" />

            {/* Content */}
            <div className="relative z-10">
                {/* Animated icons */}
                <div className="flex justify-center items-center gap-6 mb-8">
                    <Activity className="w-14 h-14 md:w-20 md:h-20 text-primary-blue animate-pulse-slow" />
                    <Brain className="w-14 h-14 md:w-20 md:h-20 text-accent-teal animate-pulse-slow" style={{ animationDelay: '0.3s' }} />
                    <Sparkles className="w-14 h-14 md:w-20 md:h-20 text-secondary-green animate-pulse-slow" style={{ animationDelay: '0.6s' }} />
                </div>

                {/* Loading text */}
                <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary-blue to-accent-teal bg-clip-text text-transparent mb-3">
                    Analyzing your symptoms...
                </h3>

                <p className="text-gray-600 font-medium mb-8">
                    AI-powered medical intelligence at work
                </p>

                {/* Progress bar */}
                <div className="max-w-xs mx-auto mb-8">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-primary-blue via-accent-teal to-secondary-green bg-size-200 animate-shimmer" style={{ backgroundSize: '200% 100%' }} />
                    </div>
                </div>

                {/* Progress dots */}
                <div className="flex justify-center items-center gap-3">
                    {[0, 1, 2, 3, 4].map((i) => (
                        <div
                            key={i}
                            className="w-4 h-4 bg-gradient-to-br from-primary-blue to-accent-teal rounded-full animate-bounce"
                            style={{
                                animationDelay: `${i * 0.15}s`,
                                animationDuration: '1s'
                            }}
                        />
                    ))}
                </div>

                {/* Sub text */}
                <p className="mt-8 text-sm md:text-base text-gray-500 max-w-md mx-auto leading-relaxed">
                    Processing symptom data and comparing against our comprehensive medical database...
                </p>
            </div>
        </div>
    );
};

export default LoadingState;
