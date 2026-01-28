/**
 * ErrorState Component
 * Displays error messages with retry option
 */
import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

const ErrorState = ({ error, onRetry }) => {
    const getErrorDetails = (errorMessage) => {
        if (errorMessage.includes('connection') || errorMessage.includes('network')) {
            return {
                icon: '🔌',
                title: 'Connection Error',
                suggestion: 'Please check your internet connection and try again.'
            };
        }
        if (errorMessage.includes('No valid symptoms')) {
            return {
                icon: '⚠️',
                title: 'No Symptoms Detected',
                suggestion: 'Please describe your symptoms in more detail. Example: "I have fever and headache"'
            };
        }
        return {
            icon: '⚙️',
            title: 'Something Went Wrong',
            suggestion: 'We encountered an error while analyzing your symptoms. Please try again.'
        };
    };

    const details = getErrorDetails(error);

    return (
        <div className="bg-white rounded-3xl shadow-lg p-12 text-center animate-fadeInUp">
            {/* Error icon */}
            <div className="text-6xl mb-4">
                {details.icon}
            </div>

            {/* Error title */}
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                {details.title}
            </h3>

            {/* Error message */}
            <p className="text-gray-600 mb-2">
                {error}
            </p>

            {/* Suggestion */}
            <p className="text-sm text-gray-500 mb-6">
                {details.suggestion}
            </p>

            {/* Retry button */}
            <button
                onClick={onRetry}
                className="
          inline-flex items-center gap-2 px-6 py-3
          bg-primary-blue text-white font-semibold rounded-lg
          hover:bg-primary-blue-hover transition-all duration-200
          hover:shadow-lg active:scale-95
        "
            >
                <RefreshCw className="w-5 h-5" />
                Try Again
            </button>
        </div>
    );
};

export default ErrorState;
