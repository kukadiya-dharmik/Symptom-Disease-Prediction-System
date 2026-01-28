import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Shield, Zap, Clock, CheckCircle, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import FloatingMedicalElements from '../components/FloatingMedicalElements';
import AnimatedBackground from '../components/AnimatedBackground';

const LandingPage = () => {
    const features = [
        {
            icon: <Brain className="w-10 h-10" />,
            title: "AI-Powered Analysis",
            description: "Advanced machine learning algorithms analyze your symptoms with high accuracy"
        },
        {
            icon: <Zap className="w-10 h-10" />,
            title: "Instant Results",
            description: "Get disease predictions in seconds with confidence scores and severity levels"
        },
        {
            icon: <Shield className="w-10 h-10" />,
            title: "Privacy First",
            description: "Your data stays local. We don't store or share your medical information"
        },
        {
            icon: <Clock className="w-10 h-10" />,
            title: "24/7 Availability",
            description: "Access intelligent health insights anytime, anywhere, on any device"
        }
    ];

    const stats = [
        { number: "25+", label: "Symptoms Recognized" },
        { number: "10+", label: "Diseases Detected" },
        { number: "75%+", label: "Accuracy Rate" },
        { number: "24/7", label: "Always Available" }
    ];

    return (
        <div className="min-h-screen bg-gradient-main relative overflow-hidden">
            {/* Animated Background Blobs */}
            <AnimatedBackground />

            {/* Floating Medical Icons */}
            <FloatingMedicalElements />

            {/* Hero Section */}
            <section className="relative">

                <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg mb-8 animate-bounce-subtle">
                            <CheckCircle className="w-5 h-5 text-secondary-green" />
                            <span className="text-sm font-semibold bg-gradient-to-r from-primary-blue to-accent-teal bg-clip-text text-transparent">
                                Powered by Machine Learning
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
                            <span className="bg-gradient-to-r from-primary-blue via-accent-teal to-secondary-green bg-clip-text text-transparent">
                                Smart Health Insights
                            </span>
                            <br />
                            <span className="text-gray-800">At Your Fingertips</span>
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
                            Describe your symptoms in plain English and get AI-powered disease predictions with
                            confidence scores, severity levels, and medical suggestions in seconds.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <Link
                                to="/checker"
                                className="group px-8 py-4 bg-gradient-button text-white font-bold text-lg rounded-xl hover:shadow-glow-blue transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-3"
                            >
                                Start Free Analysis
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                to="/how-it-works"
                                className="px-8 py-4 bg-white text-gray-800 font-bold text-lg rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                            >
                                How It Works
                            </Link>
                        </div>

                        {/* Trust Indicators */}
                        <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-secondary-green" />
                                <span>No Registration Required</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-secondary-green" />
                                <span>100% Free</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-secondary-green" />
                                <span>Privacy Protected</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-white/50 backdrop-blur-sm py-16">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="text-center group cursor-default"
                            >
                                <div className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-primary-blue to-accent-teal bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">
                                    {stat.number}
                                </div>
                                <div className="text-gray-600 font-medium">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
                            Why Choose <span className="bg-gradient-to-r from-primary-blue to-accent-teal bg-clip-text text-transparent">SymptomCheck AI?</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Advanced technology meets user-friendly design to deliver accurate health insights
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-premium hover:scale-105 transition-all duration-300 group cursor-pointer"
                            >
                                <div className="w-16 h-16 bg-gradient-to-br from-primary-blue/10 to-accent-teal/10 rounded-xl flex items-center justify-center mb-4 text-primary-blue group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Preview */}
            <section className="py-20 bg-gradient-to-br from-primary-blue/5 to-secondary-green/5">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
                            Simple 3-Step Process
                        </h2>
                        <p className="text-xl text-gray-600">
                            Get accurate health insights in under a minute
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <motion.div
                            whileInView={{ opacity: 1, x: 0 }}
                            initial={{ opacity: 0, x: -20 }}
                            transition={{ delay: 0.1 }}
                            viewport={{ once: true }}
                            className="text-center"
                        >
                            <div className="w-20 h-20 bg-gradient-button text-white text-3xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                                1
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">Describe Symptoms</h3>
                            <p className="text-gray-600">Type your symptoms in natural language</p>
                        </motion.div>

                        <motion.div
                            whileInView={{ opacity: 1, x: 0 }}
                            initial={{ opacity: 0, x: -20 }}
                            transition={{ delay: 0.2 }}
                            viewport={{ once: true }}
                            className="text-center"
                        >
                            <div className="w-20 h-20 bg-gradient-button text-white text-3xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                                2
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">AI Analysis</h3>
                            <p className="text-gray-600">Our ML model processes and analyzes</p>
                        </motion.div>

                        <motion.div
                            whileInView={{ opacity: 1, x: 0 }}
                            initial={{ opacity: 0, x: -20 }}
                            transition={{ delay: 0.3 }}
                            viewport={{ once: true }}
                            className="text-center"
                        >
                            <div className="w-20 h-20 bg-gradient-button text-white text-3xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                                3
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">Get Results</h3>
                            <p className="text-gray-600">View predictions with confidence scores</p>
                        </motion.div>
                    </div>

                    <div className="text-center mt-12">
                        <Link
                            to="/how-it-works"
                            className="inline-flex items-center gap-2 text-primary-blue font-bold text-lg hover:gap-4 transition-all duration-300"
                        >
                            Learn more about our ML pipeline
                            <TrendingUp className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="bg-gradient-to-r from-primary-blue to-accent-teal rounded-3xl p-12 md:p-16 text-center text-white shadow-premium">
                        <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
                            Ready to Check Your Symptoms?
                        </h2>
                        <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-2xl mx-auto">
                            Start your free symptom analysis now and get instant AI-powered insights
                        </p>
                        <Link
                            to="/checker"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-primary-blue font-bold text-lg rounded-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 group"
                        >
                            Start Analysis Now
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>
            </section>
        </div >
    );
};

export default LandingPage;
