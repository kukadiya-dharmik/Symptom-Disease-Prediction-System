import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message, confirmText = "Confirm", cancelText = "Cancel", type = "danger" }) => {
    if (!isOpen) return null;

    const handleConfirm = () => {
        onConfirm();
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    >
                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: "spring", duration: 0.3 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-2xl shadow-premium max-w-md w-full overflow-hidden"
                        >
                            {/* Header */}
                            <div className={`
                p-6 flex items-start gap-4
                ${type === 'danger' ? 'bg-red-50 border-b-2 border-red-200' : 'bg-blue-50 border-b-2 border-blue-200'}
              `}>
                                <div className={`
                  p-3 rounded-full
                  ${type === 'danger' ? 'bg-red-100' : 'bg-blue-100'}
                `}>
                                    <AlertTriangle className={`
                    w-6 h-6
                    ${type === 'danger' ? 'text-red-600' : 'text-blue-600'}
                  `} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-gray-800 mb-1">{title}</h3>
                                    <p className="text-gray-600">{message}</p>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-1 hover:bg-gray-200 rounded-lg transition-colors"
                                >
                                    <X className="w-5 h-5 text-gray-500" />
                                </button>
                            </div>

                            {/* Actions */}
                            <div className="p-6 flex gap-3 justify-end bg-gray-50">
                                <button
                                    onClick={onClose}
                                    className="px-6 py-2.5 bg-white border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 hover:border-gray-400 transition-all duration-300"
                                >
                                    {cancelText}
                                </button>
                                <button
                                    onClick={handleConfirm}
                                    className={`
                    px-6 py-2.5 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105
                    ${type === 'danger'
                                            ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg hover:shadow-xl'
                                            : 'bg-gradient-button text-white shadow-lg hover:shadow-glow-blue'
                                        }
                  `}
                                >
                                    {confirmText}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ConfirmModal;
