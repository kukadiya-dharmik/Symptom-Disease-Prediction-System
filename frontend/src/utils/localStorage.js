/**
 * localStorage utility functions for managing user data
 */

const HISTORY_KEY = 'symptom_checker_history';
const MAX_HISTORY_ITEMS = 50;

/**
 * Save an analysis to history
 */
export const saveToHistory = (analysis) => {
    try {
        const history = getHistory();
        const newEntry = {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            ...analysis
        };

        // Add to beginning of array and limit size
        const updatedHistory = [newEntry, ...history].slice(0, MAX_HISTORY_ITEMS);
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
        return true;
    } catch (error) {
        console.error('Error saving to history:', error);
        return false;
    }
};

/**
 * Get all analysis history
 */
export const getHistory = () => {
    try {
        const history = localStorage.getItem(HISTORY_KEY);
        return history ? JSON.parse(history) : [];
    } catch (error) {
        console.error('Error reading history:', error);
        return [];
    }
};

/**
 * Get single history item by ID
 */
export const getHistoryItem = (id) => {
    const history = getHistory();
    return history.find(item => item.id === id);
};

/**
 * Delete single history item
 */
export const deleteHistoryItem = (id) => {
    try {
        const history = getHistory();
        const updated = history.filter(item => item.id !== id);
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
        return true;
    } catch (error) {
        console.error('Error deleting history item:', error);
        return false;
    }
};

/**
 * Clear all history
 */
export const clearHistory = () => {
    try {
        localStorage.removeItem(HISTORY_KEY);
        return true;
    } catch (error) {
        console.error('Error clearing history:', error);
        return false;
    }
};

/**
 * Get history statistics
 */
export const getHistoryStats = () => {
    const history = getHistory();
    return {
        totalAnalyses: history.length,
        lastAnalysis: history[0]?.timestamp || null,
        mostCommonSymptoms: getMostCommonSymptoms(history),
    };
};

/**
 * Helper: Get most common symptoms from history
 */
const getMostCommonSymptoms = (history) => {
    const symptomCounts = {};

    history.forEach(entry => {
        entry.detected_symptoms?.forEach(symptom => {
            const name = symptom.symptom;
            symptomCounts[name] = (symptomCounts[name] || 0) + 1;
        });
    });

    return Object.entries(symptomCounts)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
        .map(([symptom, count]) => ({ symptom, count }));
};
