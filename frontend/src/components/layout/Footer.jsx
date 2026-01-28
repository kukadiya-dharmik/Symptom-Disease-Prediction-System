import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Mail, Github, Linkedin, Twitter, Heart } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white mt-20">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    {/* Brand Section */}
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <Activity className="w-8 h-8 text-primary-blue animate-pulse-slow" />
                            <span className="text-2xl font-bold bg-gradient-to-r from-primary-blue to-accent-teal bg-clip-text text-transparent">
                                SymptomCheck AI
                            </span>
                        </div>
                        <p className="text-gray-400 mb-4 max-w-md leading-relaxed">
                            AI-powered symptom analysis and disease prediction system. Leveraging machine learning
                            to provide intelligent health insights from natural language symptom descriptions.
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-gray-800 rounded-lg hover:bg-gradient-button transition-all duration-300 hover:scale-110"
                            >
                                <Github className="w-5 h-5" />
                            </a>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-gray-800 rounded-lg hover:bg-gradient-button transition-all duration-300 hover:scale-110"
                            >
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-gray-800 rounded-lg hover:bg-gradient-button transition-all duration-300 hover:scale-110"
                            >
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a
                                href="mailto:support@symptomcheck.ai"
                                className="p-2 bg-gray-800 rounded-lg hover:bg-gradient-button transition-all duration-300 hover:scale-110"
                            >
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-4 text-white">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/" className="text-gray-400 hover:text-primary-blue transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/checker" className="text-gray-400 hover:text-primary-blue transition-colors">
                                    Symptom Checker
                                </Link>
                            </li>
                            <li>
                                <Link to="/how-it-works" className="text-gray-400 hover:text-primary-blue transition-colors">
                                    How It Works
                                </Link>
                            </li>
                            <li>
                                <Link to="/symptoms" className="text-gray-400 hover:text-primary-blue transition-colors">
                                    Symptoms Database
                                </Link>
                            </li>
                            <li>
                                <Link to="/history" className="text-gray-400 hover:text-primary-blue transition-colors">
                                    Analysis History
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="text-lg font-bold mb-4 text-white">Resources</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/about" className="text-gray-400 hover:text-primary-blue transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <a href="/api/docs" className="text-gray-400 hover:text-primary-blue transition-colors">
                                    API Documentation
                                </a>
                            </li>
                            <li>
                                <a href="#privacy" className="text-gray-400 hover:text-primary-blue transition-colors">
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a href="#terms" className="text-gray-400 hover:text-primary-blue transition-colors">
                                    Terms of Service
                                </a>
                            </li>
                            <li>
                                <a href="#faq" className="text-gray-400 hover:text-primary-blue transition-colors">
                                    FAQ
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Disclaimer */}
                <div className="border-t border-gray-700 mt-8 pt-8">
                    <div className="bg-yellow-900/20 border border-yellow-700/30 rounded-lg p-4 mb-6">
                        <p className="text-yellow-400 text-sm flex items-start gap-2">
                            <span className="text-xl">⚠️</span>
                            <span>
                                <strong>Medical Disclaimer:</strong> This application is for educational purposes only.
                                It is not intended for actual medical diagnosis. Always consult qualified healthcare
                                professionals for medical concerns.
                            </span>
                        </p>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-sm text-center md:text-left">
                        © {currentYear} SymptomCheck AI. Built with React, FastAPI & Machine Learning.
                    </p>
                    <p className="text-gray-400 text-sm flex items-center gap-2">
                        Made with <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" /> for better health insights
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
