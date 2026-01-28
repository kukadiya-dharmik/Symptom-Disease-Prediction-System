import React, { useState, useEffect } from 'react';
import { Search, AlertCircle } from 'lucide-react';
import { getSymptoms } from '../services/api';
import { motion } from 'framer-motion';
import AnimatedBackground from '../components/AnimatedBackground';

const SymptomsPage = () => {
    const [symptoms, setSymptoms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchSymptoms();
    }, []);

    const fetchSymptoms = async () => {
        try {
            const data = await getSymptoms();
            setSymptoms(data.symptoms || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const filteredSymptoms = symptoms.filter(symptom =>
        symptom.canonical_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        symptom.synonyms?.some(syn => syn.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="min-h-screen bg-gradient-main relative overflow-hidden py-12">
            {/* Animated Background Blobs */}
            <AnimatedBackground />
            <div className="container mx-auto px-4 max-w-6xl">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
                        <span className="bg-gradient-to-r from-primary-blue to-accent-teal bg-clip-text text-transparent">
                            Symptoms Database
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Browse our comprehensive database of {symptoms.length} recognized symptoms and their synonyms
                    </p>
                </motion.div>

                {/* Search Bar */}
                <div className="mb-8">
                    <div className="relative max-w-2xl mx-auto">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search symptoms..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-primary-blue focus:ring-4 focus:ring-primary-blue-light/50 outline-none transition-all duration-300 text-lg"
                        />
                    </div>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="text-center py-20">
                        <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-blue border-t-transparent mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading symptoms...</p>
                    </div>
                )}

                {/* Error State */}
                {error && (
                    <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 max-w-2xl mx-auto">
                        <div className="flex items-center gap-3 text-red-600">
                            <AlertCircle className="w-6 h-6" />
                            <p className="font-semibold">{error}</p>
                        </div>
                    </div>
                )}

                {/* Symptoms Grid */}
                {!loading && !error && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredSymptoms.map((symptom, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.03 }}
                                className="bg-white rounded-xl p-5 shadow-lg hover:shadow-premium hover:scale-105 transition-all duration-300 group"
                            >
                                <h3 className="text-lg font-bold text-gray-800 mb-2 capitalize group-hover:text-primary-blue transition-colors">
                                    {symptom.canonical_name.replace(/_/g, ' ')}
                                </h3>
                                {symptom.synonyms && symptom.synonyms.length > 0 && (
                                    <div>
                                        <p className="text-sm text-gray-500 mb-2">Also known as:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {symptom.synonyms.slice(0, 3).map((syn, i) => (
                                                <span
                                                    key={i}
                                                    className="text-xs bg-primary-blue/10 text-primary-blue px-2 py-1 rounded-full"
                                                >
                                                    {syn}
                                                </span>
                                            ))}
                                            {symptom.synonyms.length > 3 && (
                                                <span className="text-xs text-gray-500 px-2 py-1">
                                                    +{symptom.synonyms.length - 3} more
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* No Results */}
                {!loading && !error && filteredSymptoms.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-xl text-gray-600">No symptoms found matching "{searchTerm}"</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SymptomsPage;
