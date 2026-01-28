import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/checker', label: 'Symptom Checker' },
        { to: '/how-it-works', label: 'How It Works' },
        { to: '/symptoms', label: 'Symptoms' },
        { to: '/history', label: 'History' },
        { to: '/about', label: 'About' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link
                        to="/"
                        className="flex items-center gap-3 group transition-transform duration-300 hover:scale-105"
                    >
                        <Activity className="w-8 h-8 md:w-10 md:h-10 text-primary-blue animate-pulse-slow" />
                        <div className="flex flex-col">
                            <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary-blue to-accent-teal bg-clip-text text-transparent">
                                SymptomCheck AI
                            </span>
                            <span className="text-xs text-gray-500 -mt-1 hidden md:block">Powered by Machine Learning</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map(({ to, label }) => (
                            <Link
                                key={to}
                                to={to}
                                className={`
                  px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300
                  ${isActive(to)
                                        ? 'bg-gradient-button text-white shadow-md scale-105'
                                        : 'text-gray-700 hover:bg-gray-100 hover:scale-105'
                                    }
                `}
                            >
                                {label}
                            </Link>
                        ))}
                    </div>

                    {/* CTA Button (Desktop) */}
                    <Link
                        to="/checker"
                        className="hidden md:block px-6 py-2.5 bg-gradient-button text-white font-bold rounded-lg hover:shadow-glow-blue transform hover:-translate-y-0.5 transition-all duration-300"
                    >
                        Start Analysis
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? (
                            <X className="w-6 h-6 text-gray-700" />
                        ) : (
                            <Menu className="w-6 h-6 text-gray-700" />
                        )}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden pb-4 animate-fadeIn">
                        <div className="flex flex-col gap-2">
                            {navLinks.map(({ to, label }) => (
                                <Link
                                    key={to}
                                    to={to}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`
                    px-4 py-3 rounded-lg font-medium transition-all duration-300
                    ${isActive(to)
                                            ? 'bg-gradient-button text-white shadow-md'
                                            : 'text-gray-700 hover:bg-gray-100'
                                        }
                  `}
                                >
                                    {label}
                                </Link>
                            ))}
                            <Link
                                to="/checker"
                                onClick={() => setIsMenuOpen(false)}
                                className="px-4 py-3 bg-gradient-button text-white font-bold rounded-lg text-center mt-2"
                            >
                                Start Analysis
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
