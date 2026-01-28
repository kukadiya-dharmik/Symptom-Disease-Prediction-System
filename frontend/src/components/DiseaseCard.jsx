/**
 * DiseaseCard Component
 * Individual disease prediction card with details
 */
import React from 'react';
import { Heart, Activity, AlertTriangle, Stethoscope } from 'lucide-react';
import ConfidenceBar from './ConfidenceBar';

const DiseaseCard = ({ prediction, rank, delay = 0 }) => {
    const { disease, confidence, severity, description, suggestion } = prediction;

    const getSeverityStyle = () => {
        switch (severity) {
            case 'mild':
                return {
                    badge: 'bg-gradient-to-r from-emerald-100 to-emerald-50 text-emerald-700 border-emerald-300',
                    border: 'border-l-emerald-500',
                    icon: <Heart className="w-5 h-5 text-emerald-600" />,
                    glow: 'hover:shadow-glow-green'
                };
            case 'moderate':
                return {
                    badge: 'bg-gradient-to-r from-amber-100 to-amber-50 text-amber-700 border-amber-300',
                    border: 'border-l-amber-500',
                    icon: <Activity className="w-5 h-5 text-amber-600" />,
                    glow: 'hover:shadow-xl'
                };
            case 'severe':
                return {
                    badge: 'bg-gradient-to-r from-red-100 to-red-50 text-red-700 border-red-300',
                    border: 'border-l-red-500',
                    icon: <AlertTriangle className="w-5 h-5 text-red-600" />,
                    glow: 'hover:shadow-xl'
                };
            default:
                return {
                    badge: 'bg-gray-100 text-gray-700 border-gray-300',
                    border: 'border-l-gray-500',
                    icon: <Activity className="w-5 h-5 text-gray-600" />,
                    glow: 'hover:shadow-xl'
                };
        }
    };

    const severityStyle = getSeverityStyle();
    const rankEmoji = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣'][rank] || `${rank + 1}️⃣`;

    return (
        <div
            className={`
        bg-gradient-card backdrop-blur-sm rounded-2xl p-5 md:p-6 
        border-l-4 ${severityStyle.border}
        transition-all duration-500 
        hover:bg-white hover:translate-x-2 hover:scale-[1.02]
        ${severityStyle.glow}
        shadow-lg animate-slideInLeft cursor-pointer group
      `}
            style={{ animationDelay: `${delay}ms` }}
        >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                <div className="flex items-center gap-3 flex-1">
                    <span className="text-3xl md:text-4xl transition-transform duration-300 group-hover:scale-110 group-hover:bounce-subtle">
                        {rankEmoji}
                    </span>
                    <div className="flex-1">
                        <h3 className="text-xl md:text-2xl font-bold text-gray-800 group-hover:text-primary-blue transition-colors duration-300">
                            {disease}
                        </h3>
                    </div>
                </div>
                <span className={`
          px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide
          border-2 ${severityStyle.badge}
          flex items-center gap-2 whitespace-nowrap
          transition-all duration-300 group-hover:scale-105
        `}>
                    {severityStyle.icon}
                    {severity}
                </span>
            </div>

            {/* Confidence bar */}
            <ConfidenceBar confidence={confidence} delay={delay + 300} />

            {/* Description */}
            <p className="text-gray-600 mt-5 mb-4 leading-relaxed text-sm md:text-base">
                {description}
            </p>

            {/* Suggestion */}
            <div className="mt-4 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-100 transition-all duration-300 group-hover:border-blue-200 group-hover:shadow-md">
                <div className="flex items-start gap-3">
                    <Stethoscope className="w-5 h-5 text-primary-blue mt-0.5 flex-shrink-0" />
                    <p className="text-sm md:text-base text-gray-700 leading-relaxed font-medium">
                        {suggestion}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DiseaseCard;
