/**
 * SymptomInput Component
 * Large text area for symptom input with analyze button
 */
import React, { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

const SymptomInput = ({ onAnalyze, isLoading }) => {
    const [symptomText, setSymptomText] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validation
        if (!symptomText.trim()) {
            setError('Please describe your symptoms');
            return;
        }

        if (symptomText.trim().length < 3) {
            setError('Please provide more detail about your symptoms');
            return;
        }

        setError('');
        onAnalyze(symptomText);
    };

    const handleChange = (e) => {
        setSymptomText(e.target.value);
        if (error) setError(''); // Clear error on typing
    };

    const isButtonDisabled = !symptomText.trim() || isLoading;

    return (
        <div className="bg-gradient-card backdrop-blur-sm rounded-3xl shadow-premium p-6 md:p-8 transition-all duration-500 hover:shadow-premium-hover hover:scale-[1.01] animate-fadeIn">
            <form onSubmit={handleSubmit}>
                {/* Label with icon */}
                <label
                    htmlFor="symptom-input"
                    className="flex items-center gap-3 text-xl md:text-2xl font-bold text-gray-800 mb-5 group"
                >
                    <span className="text-3xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">📝</span>
                    <span className="bg-gradient-to-r from-primary-blue to-accent-teal bg-clip-text text-transparent">
                        Describe Your Symptoms
                    </span>
                </label>

                {/* Textarea */}
                <textarea
                    id="symptom-input"
                    value={symptomText}
                    onChange={handleChange}
                    disabled={isLoading}
                    placeholder="Tell me what you're experiencing (e.g., I have fever and headache since yesterday...)"
                    className={`
            w-full p-4 text-base md:text-lg border-2 rounded-xl resize-y min-h-[140px] md:min-h-[150px]
            transition-all duration-300 font-normal
            ${error
                            ? 'border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100 shadow-lg shadow-red-100/50'
                            : 'border-gray-200 focus:border-primary-blue focus:ring-4 focus:ring-primary-blue-light/50 focus:shadow-glow-blue'
                        }
            ${isLoading ? 'bg-gray-50 cursor-not-allowed opacity-70' : 'bg-white hover:border-gray-300'}
            focus:outline-none placeholder:text-gray-400
          `}
                    rows={5}
                />

                {/* Error message */}
                {error && (
                    <p className="mt-3 text-sm text-red-600 flex items-center gap-2 animate-fadeInUp bg-red-50 p-3 rounded-lg border border-red-200">
                        <span className="text-lg">⚠️</span>
                        <span className="font-medium">{error}</span>
                    </p>
                )}

                {/* Submit button */}
                <button
                    type="submit"
                    disabled={isButtonDisabled}
                    className={`
            w-full mt-6 h-14 md:h-16 rounded-xl font-bold text-lg md:text-xl
            flex items-center justify-center gap-3
            transition-all duration-300 transform relative overflow-hidden
            ${isButtonDisabled
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-gradient-button text-white hover:bg-gradient-button-hover hover:-translate-y-1 hover:shadow-glow-blue active:translate-y-0 active:scale-[0.98] group'
                        }
          `}
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="w-6 h-6 animate-spin" />
                            <span className="tracking-wide">Analyzing...</span>
                        </>
                    ) : (
                        <>
                            <Send className="w-5 h-5 md:w-6 md:h-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                            <span className="tracking-wide">Analyze Symptoms</span>
                        </>
                    )}
                    {/* Shimmer effect overlay */}
                    {!isButtonDisabled && !isLoading && (
                        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    )}
                </button>

                {/* Helper tip */}
                <p className="mt-5 text-xs md:text-sm text-gray-600 flex items-center gap-2 bg-blue-50 p-3 rounded-lg border border-blue-100">
                    <span className="text-base">💡</span>
                    <span className="leading-relaxed">Tip: Describe symptoms in plain language - our AI understands natural speech</span>
                </p>
            </form>
        </div>
    );
};

export default SymptomInput;
