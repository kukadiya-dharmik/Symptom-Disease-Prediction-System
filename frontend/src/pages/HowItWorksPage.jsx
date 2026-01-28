import React from 'react';
import { Brain, Database, Cpu, TrendingUp, CheckCircle2, Code } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedBackground from '../components/AnimatedBackground';

const HowItWorksPage = () => {
    const steps = [
        {
            icon: <Code className="w-12 h-12" />,
            title: "1. Symptom Extraction",
            description: "Your free-text input is preprocessed and parsed using natural language processing",
            details: [
                "Text normalization and cleaning",
                "N-gram extraction for multi-word symptoms",
                "Fuzzy matching with 75-80% threshold",
                "Typo tolerance and synonym resolution"
            ]
        },
        {
            icon: <Database className="w-12 h-12" />,
            title: "2. Feature Engineering",
            description: "Identified symptoms are converted into a binary feature vector for ML processing",
            details: [
                "25 canonical symptoms database",
                "One-hot encoding (binary vector)",
                "Symptom presence indicators",
                "Feature standardization"
            ]
        },
        {
            icon: <Cpu className="w-12 h-12" />,
            title: "3. ML Prediction",
            description: "Logistic Regression model analyzes the feature vector and generates predictions",
            details: [
                "Scikit-learn Logistic Regression",
                "Trained on symptom-disease patterns",
                "Multi-class probability output",
                "Confidence score calculation"
            ]
        },
        {
            icon: <TrendingUp className="w-12 h-12" />,
            title: "4. Result Ranking",
            description: "Predictions are ranked by confidence and enriched with medical information",
            details: [
                "Top-K disease selection",
                "Confidence threshold filtering",
                "Severity level assignment",
                "AI-generated medical suggestions"
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-main relative overflow-hidden py-12">
            {/* Animated Background Blobs */}
            <AnimatedBackground />
            <div className="container mx-auto px-4 max-w-6xl">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <Brain className="w-20 h-20 text-primary-blue mx-auto mb-6 animate-pulse-slow" />
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
                        <span className="bg-gradient-to-r from-primary-blue to-accent-teal bg-clip-text text-transparent">
                            How It Works
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Our AI-powered system uses advanced machine learning to analyze your symptoms
                        and provide accurate disease predictions in four simple steps
                    </p>
                </motion.div>

                {/* ML Pipeline Steps */}
                <div className="space-y-8 mb-16">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-2xl p-6 md:p-8 shadow-premium hover:shadow-premium-hover transition-all duration-300 group"
                        >
                            <div className="flex flex-col md:flex-row gap-6">
                                {/* Icon */}
                                <div className="flex-shrink-0">
                                    <div className="w-20 h-20 bg-gradient-to-br from-primary-blue/10 to-accent-teal/10 rounded-xl flex items-center justify-center text-primary-blue group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                                        {step.icon}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex-1">
                                    <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
                                        {step.title}
                                    </h3>
                                    <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                                        {step.description}
                                    </p>
                                    <ul className="grid md:grid-cols-2 gap-2">
                                        {step.details.map((detail, i) => (
                                            <li key={i} className="flex items-start gap-2 text-gray-700">
                                                <CheckCircle2 className="w-5 h-5 text-secondary-green flex-shrink-0 mt-0.5" />
                                                <span>{detail}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Visual Flow */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl p-8 shadow-premium"
                >
                    <h2 className="text-3xl font-bold text-center mb-8">
                        <span className="bg-gradient-to-r from-primary-blue to-accent-teal bg-clip-text text-transparent">
                            Complete Data Flow
                        </span>
                    </h2>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="text-center flex-1">
                            <div className="w-16 h-16 bg-gradient-button rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                                📝
                            </div>
                            <p className="font-semibold text-gray-800">User Input</p>
                            <p className="text-sm text-gray-600">"fever and headache"</p>
                        </div>

                        <div className="hidden md:block text-3xl text-primary-blue">→</div>

                        <div className="text-center flex-1">
                            <div className="w-16 h-16 bg-gradient-button rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                                🔍
                            </div>
                            <p className="font-semibold text-gray-800">NLP Processing</p>
                            <p className="text-sm text-gray-600">Symptom extraction</p>
                        </div>

                        <div className="hidden md:block text-3xl text-primary-blue">→</div>

                        <div className="text-center flex-1">
                            <div className="w-16 h-16 bg-gradient-button rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                                🧮
                            </div>
                            <p className="font-semibold text-gray-800">Feature Vector</p>
                            <p className="text-sm text-gray-600">[1, 0, 1, 0...]</p>
                        </div>

                        <div className="hidden md:block text-3xl text-primary-blue">→</div>

                        <div className="text-center flex-1">
                            <div className="w-16 h-16 bg-gradient-button rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                                🤖
                            </div>
                            <p className="font-semibold text-gray-800">ML Model</p>
                            <p className="text-sm text-gray-600">Logistic Regression</p>
                        </div>

                        <div className="hidden md:block text-3xl text-primary-blue">→</div>

                        <div className="text-center flex-1">
                            <div className="w-16 h-16 bg-gradient-button rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                                ✅
                            </div>
                            <p className="font-semibold text-gray-800">Predictions</p>
                            <p className="text-sm text-gray-600">Ranked results</p>
                        </div>
                    </div>
                </motion.div>

                {/* Tech Stack */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 bg-gradient-to-br from-primary-blue/5 to-secondary-green/5 rounded-2xl p-8"
                >
                    <h2 className="text-3xl font-bold text-center mb-8">Technology Stack</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-white rounded-xl p-6 shadow-lg">
                            <h3 className="font-bold text-xl mb-3 text-primary-blue">Machine Learning</h3>
                            <ul className="space-y-2 text-gray-700">
                                <li>• Scikit-learn</li>
                                <li>• Logistic Regression</li>
                                <li>• FuzzyWuzzy (string matching)</li>
                                <li>• NumPy & Pandas</li>
                            </ul>
                        </div>
                        <div className="bg-white rounded-xl p-6 shadow-lg">
                            <h3 className="font-bold text-xl mb-3 text-accent-teal">Backend API</h3>
                            <ul className="space-y-2 text-gray-700">
                                <li>• FastAPI</li>
                                <li>• Pydantic validation</li>
                                <li>• Uvicorn ASGI server</li>
                                <li>• RESTful architecture</li>
                            </ul>
                        </div>
                        <div className="bg-white rounded-xl p-6 shadow-lg">
                            <h3 className="font-bold text-xl mb-3 text-secondary-green">Frontend</h3>
                            <ul className="space-y-2 text-gray-700">
                                <li>• React 18</li>
                                <li>• Tailwind CSS</li>
                                <li>• Framer Motion</li>
                                <li>• Axios HTTP client</li>
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default HowItWorksPage;
