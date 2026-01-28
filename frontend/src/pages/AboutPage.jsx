import React from 'react';
import { Users, Target, Lightbulb, Award, Github, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedBackground from '../components/AnimatedBackground';

const AboutPage = () => {
    const team = [
        { name: "ML Engineer", role: "Machine Learning & AI" },
        { name: "Backend Developer", role: "FastAPI & System Architecture" },
        { name: "Frontend Developer", role: "React & UI/UX Design" }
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
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
                        <span className="bg-gradient-to-r from-primary-blue to-accent-teal bg-clip-text text-transparent">
                            About SymptomCheck AI
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        An innovative AI-powered health technology project that leverages machine learning
                        to make symptom analysis accessible to everyone
                    </p>
                </motion.div>

                {/* Mission & Vision */}
                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-2xl p-8 shadow-premium"
                    >
                        <Target className="w-12 h-12 text-primary-blue mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
                        <p className="text-gray-600 leading-relaxed">
                            To democratize access to intelligent health insights by combining cutting-edge
                            machine learning with user-friendly design, helping people make informed decisions
                            about their health while emphasizing the importance of professional medical care.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-2xl p-8 shadow-premium"
                    >
                        <Lightbulb className="w-12 h-12 text-accent-teal mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h2>
                        <p className="text-gray-600 leading-relaxed">
                            To create a future where AI-assisted health tools empower individuals with
                            knowledge and insights, bridging the gap between initial symptoms and professional
                            medical consultation through technology and innovation.
                        </p>
                    </motion.div>
                </div>

                {/* Project Info */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-br from-primary-blue/5 to-secondary-green/5 rounded-2xl p-8 md:p-12 mb-16"
                >
                    <h2 className="text-3xl font-bold text-center mb-8">
                        <span className="bg-gradient-to-r from-primary-blue to-accent-teal bg-clip-text text-transparent">
                            Project Overview
                        </span>
                    </h2>
                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                        <div className="text-center">
                            <div className="text-4xl font-bold text-primary-blue mb-2">25+</div>
                            <div className="text-gray-600 font-medium">Symptoms Recognized</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-accent-teal mb-2">10+</div>
                            <div className="text-gray-600 font-medium">Diseases Covered</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-secondary-green mb-2">75%+</div>
                            <div className="text-gray-600 font-medium">Prediction Accuracy</div>
                        </div>
                    </div>
                    <p className="text-center text-gray-700 leading-relaxed max-w-3xl mx-auto">
                        Built as an educational project to demonstrate the power of machine learning in
                        healthcare technology. This system combines natural language processing, fuzzy
                        matching, and logistic regression to provide intelligent symptom analysis.
                    </p>
                </motion.div>

                {/* Team Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <div className="text-center mb-12">
                        <Users className="w-12 h-12 text-primary-blue mx-auto mb-4" />
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">Development Team</h2>
                        <p className="text-gray-600">Passionate developers and ML enthusiasts</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {team.map((member, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-premium hover:scale-105 transition-all duration-300"
                            >
                                <div className="w-20 h-20 bg-gradient-button rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                                    {member.name.charAt(0)}
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                                <p className="text-gray-600 mb-4">{member.role}</p>
                                <div className="flex justify-center gap-3">
                                    <a href="#" className="text-gray-400 hover:text-primary-blue transition-colors">
                                        <Github className="w-5 h-5" />
                                    </a>
                                    <a href="#" className="text-gray-400 hover:text-primary-blue transition-colors">
                                        <Linkedin className="w-5 h-5" />
                                    </a>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Tech Showcase */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl p-8 md:p-12 shadow-premium"
                >
                    <Award className="w-12 h-12 text-secondary-green mx-auto mb-6" />
                    <h2 className="text-3xl font-bold text-center mb-8">
                        <span className="bg-gradient-to-r from-primary-blue to-accent-teal bg-clip-text text-transparent">
                            Built With Modern Technology
                        </span>
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-bold text-xl text-gray-800 mb-3">Frontend</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• React 18 with Hooks</li>
                                <li>• Tailwind CSS for styling</li>
                                <li>• Framer Motion animations</li>
                                <li>• React Router navigation</li>
                                <li>• Axios HTTP client</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-bold text-xl text-gray-800 mb-3">Backend & ML</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• FastAPI Python framework</li>
                                <li>• Scikit-learn ML library</li>
                                <li>• Logistic Regression model</li>
                                <li>• FuzzyWuzzy string matching</li>
                                <li>• Pydantic data validation</li>
                            </ul>
                        </div>
                    </div>
                </motion.div>

                {/* Disclaimer */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-8"
                >
                    <h3 className="text-xl font-bold text-yellow-800 mb-4 flex items-center gap-2">
                        ⚠️ Educational Purpose Disclaimer
                    </h3>
                    <p className="text-yellow-700 leading-relaxed">
                        This project is developed for <strong>educational and demonstration purposes only</strong>.
                        It is not intended to replace professional medical advice, diagnosis, or treatment.
                        Always seek the advice of qualified health providers with any questions you may have
                        regarding a medical condition.
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default AboutPage;
