/**
 * SymptomChips Component
 * Displays detected symptoms as colored chips/tags with premium styling
 */
import React from 'react';
import { Check, Sparkles } from 'lucide-react';

const SymptomChips = ({ symptoms }) => {
    if (!symptoms || symptoms.length === 0) return null;

    const getChipStyle = (matchScore) => {
        if (matchScore >= 90) {
            return {
                gradient: 'from-emerald-100 via-green-100 to-emerald-50',
                border: 'border-emerald-300',
                icon: 'text-emerald-600',
                text: 'text-emerald-800'
            };
        }
        if (matchScore >= 70) {
            return {
                gradient: 'from-sky-100 via-blue-100 to-cyan-50',
                border: 'border-sky-300',
                icon: 'text-sky-600',
                text: 'text-sky-800'
            };
        }
        return {
            gradient: 'from-purple-100 via-violet-100 to-purple-50',
            border: 'border-purple-300',
            icon: 'text-purple-600',
            text: 'text-purple-800'
        };
    };

    return (
        <div className="mb-8">
            <h3 className="text-sm md:text-base font-bold text-gray-700 mb-4 uppercase tracking-wide flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary-blue" />
                Detected Symptoms
            </h3>
            <div className="flex flex-wrap gap-2 md:gap-3">
                {symptoms.map((symptom, index) => {
                    // Support both old format (match_score) and new format (confidence)
                    const score = symptom.match_score || symptom.confidence || 0;
                    const chipStyle = getChipStyle(score);
                    return (
                        <div
                            key={index}
                            className={`
                inline-flex items-center gap-2 px-4 py-2.5 rounded-full
                bg-gradient-to-r ${chipStyle.gradient}
                border-2 ${chipStyle.border}
                font-semibold ${chipStyle.text} text-sm md:text-base
                animate-fadeInUp shadow-md
                hover:scale-110 hover:shadow-lg
                transition-all duration-300 cursor-default
                group
              `}
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <Check className={`w-4 h-4 ${chipStyle.icon} group-hover:animate-bounce-subtle`} />
                            <span className="capitalize">{symptom.symptom.replace('_', ' ')}</span>
                            <span className="text-xs font-bold opacity-75">({score}%)</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default SymptomChips;
