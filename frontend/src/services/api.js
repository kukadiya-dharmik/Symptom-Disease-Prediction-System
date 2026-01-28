/**
 * API Service for backend communication
 */
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 30000, // 30 seconds
});

/**
 * Predict diseases from symptom text using Gemini AI
 * @param {string} text - Symptom description
 * @param {string} location - User location for doctor recommendations (optional)
 * @returns {Promise} Enhanced API response with medicines, diet, and doctors
 */
export const predictDisease = async (text, location = null) => {
    try {
        const response = await api.post('/predict-enhanced', {
            text,
            location,
        });
        return response.data;
    } catch (error) {
        if (error.response) {
            // Server responded with error
            throw new Error(error.response.data.detail || error.response.data.error || 'Server error occurred');
        } else if (error.request) {
            // Request made but no response
            throw new Error('Unable to reach server. Please check your connection.');
        } else {
            // Other errors
            throw new Error('An unexpected error occurred');
        }
    }
};

/**
 * Get all available symptoms
 * @returns {Promise} List of symptoms
 */
export const getSymptoms = async () => {
    try {
        const response = await api.get('/symptoms');
        return response.data;
    } catch (error) {
        throw new Error('Failed to fetch symptoms');
    }
};

/**
 * Health check
 * @returns {Promise} Health status
 */
export const healthCheck = async () => {
    try {
        const response = await api.get('/health');
        return response.data;
    } catch (error) {
        throw new Error('Health check failed');
    }
};

export default api;
