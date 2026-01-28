import React, { useState, useEffect } from 'react';
import { getHistory, deleteHistoryItem, clearHistory } from '../utils/localStorage';
import { Trash2, Clock, AlertCircle, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ConfirmModal from '../components/ConfirmModal';
import AnimatedBackground from '../components/AnimatedBackground';

const HistoryPage = () => {
    const [history, setHistory] = useState([]);
    const [confirmModal, setConfirmModal] = useState({ isOpen: false, type: '', itemId: null });

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = () => {
        setHistory(getHistory());
    };

    const handleDelete = (id) => {
        setConfirmModal({ isOpen: true, type: 'delete', itemId: id });
    };

    const handleClearAll = () => {
        setConfirmModal({ isOpen: true, type: 'clearAll', itemId: null });
    };

    const handleConfirmAction = () => {
        if (confirmModal.type === 'delete') {
            deleteHistoryItem(confirmModal.itemId);
        } else if (confirmModal.type === 'clearAll') {
            clearHistory();
        }
        loadHistory();
        setConfirmModal({ isOpen: false, type: '', itemId: null });
    };

    const closeModal = () => {
        setConfirmModal({ isOpen: false, type: '', itemId: null });
    };

    const formatDate = (isoString) => {
        const date = new Date(isoString);
        return new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(date);
    };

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
                    <Clock className="w-20 h-20 text-primary-blue mx-auto mb-6 animate-pulse-slow" />
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
                        <span className="bg-gradient-to-r from-primary-blue to-accent-teal bg-clip-text text-transparent">
                            Analysis History
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600">
                        View your past symptom analyses ({history.length} total)
                    </p>
                </motion.div>

                {/* Clear All Button */}
                {history.length > 0 && (
                    <div className="flex justify-end mb-6">
                        <button
                            onClick={handleClearAll}
                            className="px-4 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
                        >
                            <Trash2 className="w-4 h-4" />
                            Clear All History
                        </button>
                    </div>
                )}

                {/* Empty State */}
                {history.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-20"
                    >
                        <AlertCircle className="w-24 h-24 text-gray-300 mx-auto mb-6" />
                        <h2 className="text-2xl font-bold text-gray-600 mb-4">No Analysis History</h2>
                        <p className="text-gray-500 mb-8">
                            Your symptom analyses will appear here after you start using the checker
                        </p>
                        <Link
                            to="/checker"
                            className="inline-block px-8 py-3 bg-gradient-button text-white font-bold rounded-lg hover:shadow-glow-blue transition-all duration-300"
                        >
                            Start Your First Analysis
                        </Link>
                    </motion.div>
                )}

                {/* History List */}
                {history.length > 0 && (
                    <div className="space-y-4">
                        {history.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-premium transition-all duration-300 group"
                            >
                                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                                    {/* Content */}
                                    <div className="flex-1">
                                        {/* Date */}
                                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                                            <Calendar className="w-4 h-4" />
                                            <span>{formatDate(item.timestamp)}</span>
                                        </div>

                                        {/* Input Text */}
                                        <p className="text-gray-800 font-medium mb-3">{item.input_text}</p>

                                        {/* Detected Symptoms */}
                                        {item.detected_symptoms && item.detected_symptoms.length > 0 && (
                                            <div className="mb-3">
                                                <p className="text-sm text-gray-600 mb-2">Detected Symptoms:</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {item.detected_symptoms.map((symptom, i) => (
                                                        <span
                                                            key={i}
                                                            className="text-xs bg-primary-blue/10 text-primary-blue px-3 py-1 rounded-full font-medium"
                                                        >
                                                            {symptom.symptom} ({symptom.match_score}%)
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Predictions */}
                                        {item.predictions && item.predictions.length > 0 && (
                                            <div>
                                                <p className="text-sm text-gray-600 mb-2">Predictions:</p>
                                                <div className="space-y-1">
                                                    {item.predictions.slice(0, 3).map((pred, i) => (
                                                        <div key={i} className="flex items-center gap-3 text-sm">
                                                            <span className="font-semibold text-gray-800">{pred.disease}</span>
                                                            <span className="text-primary-blue">{Math.round(pred.confidence * 100)}%</span>
                                                            <span className={`
                                text-xs px-2 py-0.5 rounded-full
                                ${pred.severity === 'mild' ? 'bg-green-100 text-green-700' : ''}
                                ${pred.severity === 'moderate' ? 'bg-yellow-100 text-yellow-700' : ''}
                                ${pred.severity === 'severe' ? 'bg-red-100 text-red-700' : ''}
                              `}>
                                                                {pred.severity}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Delete Button */}
                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-300 self-start md:self-center"
                                        title="Delete this analysis"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Confirmation Modal */}
                <ConfirmModal
                    isOpen={confirmModal.isOpen}
                    onClose={closeModal}
                    onConfirm={handleConfirmAction}
                    title={confirmModal.type === 'delete' ? 'Delete Analysis' : 'Clear All History'}
                    message={
                        confirmModal.type === 'delete'
                            ? 'Are you sure you want to delete this analysis from your history?'
                            : 'Are you sure you want to clear all analysis history? This action cannot be undone.'
                    }
                    confirmText={confirmModal.type === 'delete' ? 'Delete' : 'Clear All'}
                    cancelText="Cancel"
                    type="danger"
                />
            </div>
        </div>
    );
};

export default HistoryPage;
