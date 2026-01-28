/**
 * Enhanced ResultCard Component for Gemini AI Results
 * Displays comprehensive medical analysis including conditions, medicines, diet, and more
 */
import React from 'react';
import { CheckCircle2, AlertTriangle, Pill, UtensilsCrossed, Stethoscope, Home, AlertCircle } from 'lucide-react';
import SymptomChips from './SymptomChips';
import DiseaseCard from './DiseaseCard';

const ResultCard = ({ result }) => {
    const {
        detected_symptoms,
        possible_conditions,
        medicines = [],
        dietary_recommendations,
        doctor_specializations = [],
        urgency_level,
        home_care = [],
        warning_signs = [],
        input_text
    } = result;

    // Map possible_conditions to predictions format for DiseaseCard compatibility
    const predictions = possible_conditions?.map(condition => ({
        disease: condition.condition,
        confidence: condition.confidence / 100, // Convert to 0-1 scale
        severity: condition.severity,
        description: condition.description,
        suggestion: condition.common_in ? `Common in: ${condition.common_in}` : ''
    })) || [];

    // Get urgency color
    const getUrgencyColor = (level) => {
        const colors = {
            low: 'text-green-600 bg-green-50 border-green-200',
            medium: 'text-yellow-600 bg-yellow-50 border-yellow-200',
            high: 'text-orange-600 bg-orange-50 border-orange-200',
            emergency: 'text-red-600 bg-red-50 border-red-200'
        };
        return colors[level] || colors.medium;
    };

    return (
        <div className="bg-white rounded-3xl shadow-lg p-8 animate-fadeInUp space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-8 h-8 text-secondary-green" />
                    <h2 className="text-2xl font-bold text-gray-800">
                        AI Analysis Complete
                    </h2>
                </div>
                {urgency_level && (
                    <div className={`px-4 py-2 rounded-full border ${getUrgencyColor(urgency_level)}`}>
                        <span className="text-sm font-semibold uppercase">{urgency_level} Urgency</span>
                    </div>
                )}
            </div>

            {/* Input Text */}
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-sm text-gray-500 mb-1">Your Input:</p>
                <p className="text-gray-700 italic">"{input_text}"</p>
            </div>

            {/* Detected Symptoms */}
            <SymptomChips symptoms={detected_symptoms} />

            {/* Divider */}
            <div className="border-t border-gray-200" />

            {/* Possible Conditions */}
            <div>
                <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wide flex items-center gap-2">
                    <Stethoscope className="w-4 h-4" />
                    Possible Conditions
                </h3>
                {predictions && predictions.length > 0 ? (
                    <div className="space-y-4">
                        {predictions.map((prediction, index) => (
                            <DiseaseCard
                                key={index}
                                prediction={prediction}
                                rank={index}
                                delay={index * 150}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-500">
                        <p>No conditions identified with sufficient confidence.</p>
                    </div>
                )}
            </div>

            {/* Medicines */}
            {medicines && medicines.length > 0 && (
                <>
                    <div className="border-t border-gray-200" />
                    <div>
                        <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wide flex items-center gap-2">
                            <Pill className="w-4 h-4" />
                            Suggested Medicines
                        </h3>
                        <div className="grid gap-4">
                            {medicines.map((med, index) => (
                                <div key={index} className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                                    <div className="flex items-start justify-between mb-2">
                                        <h4 className="font-semibold text-blue-900">{med.name}</h4>
                                        <span className="text-xs px-2 py-1 bg-blue-200 text-blue-800 rounded-full">
                                            {med.type}
                                        </span>
                                    </div>
                                    <p className="text-sm text-blue-800 mb-1"><strong>Purpose:</strong> {med.purpose}</p>
                                    <p className="text-sm text-blue-800 mb-1"><strong>Dosage:</strong> {med.dosage}</p>
                                    {med.warnings && (
                                        <p className="text-xs text-blue-700 mt-2 flex items-start gap-1">
                                            <AlertCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                            {med.warnings}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}

            {/* Dietary Recommendations */}
            {dietary_recommendations && (
                <>
                    <div className="border-t border-gray-200" />
                    <div>
                        <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wide flex items-center gap-2">
                            <UtensilsCrossed className="w-4 h-4" />
                            Dietary Recommendations
                        </h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                                <h4 className="font-semibold text-green-900 mb-2">✓ Foods to Eat</h4>
                                <ul className="text-sm text-green-800 space-y-1">
                                    {dietary_recommendations.foods_to_eat?.map((food, i) => (
                                        <li key={i}>• {food}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                                <h4 className="font-semibold text-red-900 mb-2">✗ Foods to Avoid</h4>
                                <ul className="text-sm text-red-800 space-y-1">
                                    {dietary_recommendations.foods_to_avoid?.map((food, i) => (
                                        <li key={i}>• {food}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        {dietary_recommendations.hydration && (
                            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <p className="text-sm text-blue-800">
                                    <strong>Hydration:</strong> {dietary_recommendations.hydration}
                                </p>
                            </div>
                        )}
                    </div>
                </>
            )}

            {/* Home Care */}
            {home_care && home_care.length > 0 && (
                <>
                    <div className="border-t border-gray-200" />
                    <div>
                        <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wide flex items-center gap-2">
                            <Home className="w-4 h-4" />
                            Home Care Tips
                        </h3>
                        <ul className="space-y-2">
                            {home_care.map((tip, i) => (
                                <li key={i} className="flex items-start gap-2 text-gray-700">
                                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm">{tip}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </>
            )}

            {/* Doctor Specializations */}
            {doctor_specializations && doctor_specializations.length > 0 && (
                <>
                    <div className="border-t border-gray-200" />
                    <div>
                        <h3 className="text-sm font-semibold text-gray-600 mb-3 uppercase tracking-wide flex items-center gap-2">
                            <Stethoscope className="w-4 h-4" />
                            Recommended Doctor Specializations
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {doctor_specializations.map((spec, i) => (
                                <span key={i} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                                    {spec}
                                </span>
                            ))}
                        </div>
                    </div>
                </>
            )}

            {/* Warning Signs */}
            {warning_signs && warning_signs.length > 0 && (
                <>
                    <div className="border-t border-gray-200" />
                    <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                        <h3 className="text-sm font-semibold text-red-900 mb-3 uppercase tracking-wide flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4" />
                            Warning Signs - Seek Immediate Care
                        </h3>
                        <ul className="space-y-2">
                            {warning_signs.map((sign, i) => (
                                <li key={i} className="flex items-start gap-2 text-red-800">
                                    <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm font-medium">{sign}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </>
            )}

            {/* Medical Disclaimer */}
            <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-amber-900">
                        <p className="font-semibold mb-1">Medical Disclaimer</p>
                        <p className="text-amber-800">
                            This AI-powered analysis is for educational purposes only. <strong>Do not use for actual medical diagnosis.</strong> Always consult qualified healthcare professionals for medical concerns.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResultCard;
