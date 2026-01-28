"""
Google Gemini AI Service for intelligent symptom analysis
"""

from google import genai
from google.genai import types
import json
import logging
from typing import Dict, List, Optional
from app.core.config import settings

logger = logging.getLogger(__name__)


class GeminiService:
    """Service for Google Gemini API integration"""
    
    def __init__(self):
        self.client = None
        self.is_initialized = False
        
    def initialize(self):
        """Initialize Gemini API with API key"""
        try:
            if not settings.GEMINI_API_KEY:
                logger.error("Gemini API key not found in environment variables")
                return False
                
            self.client = genai.Client(api_key=settings.GEMINI_API_KEY)
            self.is_initialized = True
            logger.info("Gemini API initialized successfully")
            return True
        except Exception as e:
            logger.error(f"Failed to initialize Gemini API: {e}")
            self.is_initialized = False
            return False
    
    def analyze_symptoms(self, symptoms_text: str) -> Dict:
        """
        Analyze symptoms using Gemini AI
        
        Returns comprehensive medical analysis including:
        - Possible conditions
        - Severity assessment
        - Suggested medicines
        - Dietary recommendations
        - Doctor recommendations by specialty
        """
        if not self.is_initialized:
            if not self.initialize():
                raise Exception("Gemini API not initialized")
        
        try:
            prompt = f"""You are an expert medical AI assistant. Analyze the following symptoms and provide a comprehensive medical assessment.

Symptoms: {symptoms_text}

Provide your response in the following JSON format (valid JSON only, no markdown):
{{
    "detected_symptoms": [
        {{"symptom": "symptom name", "confidence": 95}}
    ],
    "possible_conditions": [
        {{
            "condition": "Disease/Condition name",
            "confidence": 85,
            "severity": "mild/moderate/severe",
            "description": "Brief description of the condition",
            "common_in": "demographic information"
        }}
    ],
    "medicines": [
        {{
            "name": "Medicine name",
            "purpose": "What it treats",
            "dosage": "Recommended dosage",
            "type": "OTC/Prescription",
            "warnings": "Important warnings if any"
        }}
    ],
    "dietary_recommendations": {{
        "foods_to_eat": ["food 1", "food 2", "food 3"],
        "foods_to_avoid": ["food 1", "food 2", "food 3"],
        "hydration": "hydration advice",
        "general_tips": ["tip 1", "tip 2"]
    }},
    "doctor_specializations": ["Specialization 1", "Specialization 2"],
    "urgency_level": "low/medium/high/emergency",
    "when_to_see_doctor": "Advice on when to consult a doctor",
    "home_care": ["home care tip 1", "home care tip 2"],
    "warning_signs": ["warning sign 1", "warning sign 2"]
}}

Important:
1. Be realistic and accurate
2. Always recommend seeing a doctor for serious symptoms
3. Suggest only common, safe OTC medicines
4. Provide practical dietary advice
5. Return ONLY valid JSON, no additional text or markdown formatting"""

            response = self.client.models.generate_content(
                model='gemini-2.5-flash',
                contents=prompt
            )
            
            result_text = response.text.strip()
            
            # Clean markdown formatting if present
            if result_text.startswith('```'):
                # Remove markdown code blocks
                result_text = result_text.split('```')[1]
                if result_text.startswith('json'):
                    result_text = result_text[4:].strip()
            
            # Parse JSON response
            try:
                analysis = json.loads(result_text)
                return analysis
            except json.JSONDecodeError as e:
                logger.error(f"Failed to parse Gemini response as JSON: {e}")
                logger.error(f"Response text: {result_text}")
                # Return a fallback response
                return self._get_fallback_response(symptoms_text)
                
        except Exception as e:
            logger.error(f"Gemini API error: {e}")
            raise Exception(f"Failed to analyze symptoms: {str(e)}")
    
    def _get_fallback_response(self, symptoms_text: str) -> Dict:
        """Fallback response if Gemini fails"""
        return {
            "detected_symptoms": [
                {"symptom": "Multiple symptoms detected", "confidence": 50}
            ],
            "possible_conditions": [
                {
                    "condition": "Unable to analyze",
                    "confidence": 0,
                    "severity": "unknown",
                    "description": "Please consult a healthcare professional for proper diagnosis",
                    "common_in": "N/A"
                }
            ],
            "medicines": [],
            "dietary_recommendations": {
                "foods_to_eat": ["Balanced diet", "Fresh fruits", "Vegetables"],
                "foods_to_avoid": ["Processed foods", "Excessive sugar"],
                "hydration": "Drink plenty of water",
                "general_tips": ["Get adequate rest", "Maintain good hygiene"]
            },
            "doctor_specializations": ["General Physician"],
            "urgency_level": "medium",
            "when_to_see_doctor": "Consult a doctor if symptoms persist or worsen",
            "home_care": ["Rest", "Stay hydrated"],
            "warning_signs": ["Severe pain", "High fever", "Difficulty breathing"]
        }


# Singleton instance
gemini_service = GeminiService()
