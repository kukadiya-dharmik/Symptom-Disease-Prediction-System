"""
Health check and metadata endpoints
"""

from fastapi import APIRouter, HTTPException, status
from app.models.schemas import HealthResponse, SymptomsResponse, Symptom, ErrorResponse
# ML service disabled - using Gemini AI
# from app.services.ml_service import ml_service
from app.core.config import settings
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1", tags=["Health & Info"])

# Common symptoms list for Gemini-based system
COMMON_SYMPTOMS = [
    {"id": 1, "canonical_name": "fever", "synonyms": ["high temperature", "pyrexia", "elevated temperature"]},
    {"id": 2, "canonical_name": "headache", "synonyms": ["head pain", "migraine", "cephalalgia"]},
    {"id": 3, "canonical_name": "cough", "synonyms": ["coughing", "hacking", "tussis"]},
    {"id": 4, "canonical_name": "fatigue", "synonyms": ["tiredness", "exhaustion", "weakness", "lethargy"]},
    {"id": 5, "canonical_name": "body_ache", "synonyms": ["muscle pain", "myalgia", "body pain"]},
    {"id": 6, "canonical_name": "sore_throat", "synonyms": ["throat pain", "pharyngitis", "painful throat"]},
    {"id": 7, "canonical_name": "runny_nose", "synonyms": ["nasal discharge", "rhinorrhea", "stuffy nose"]},
    {"id": 8, "canonical_name": "nausea", "synonyms": ["sick feeling", "queasiness", "stomach upset"]},
    {"id": 9, "canonical_name": "vomiting", "synonyms": ["throwing up", "emesis", "retching"]},
    {"id": 10, "canonical_name": "diarrhea", "synonyms": ["loose stools", "upset stomach", "frequent bowel movements"]},
    {"id": 11, "canonical_name": "abdominal_pain", "synonyms": ["stomach pain", "belly ache", "tummy ache"]},
    {"id": 12, "canonical_name": "chest_pain", "synonyms": ["chest discomfort", "thoracic pain", "angina"]},
    {"id": 13, "canonical_name": "shortness_of_breath", "synonyms": ["breathlessness", "dyspnea", "difficulty breathing"]},
    {"id": 14, "canonical_name": "dizziness", "synonyms": ["lightheadedness", "vertigo", "unsteadiness"]},
    {"id": 15, "canonical_name": "chills", "synonyms": ["shivering", "shakes", "feeling cold"]},
    {"id": 16, "canonical_name": "sweating", "synonyms": ["perspiration", "night sweats", "excessive sweating"]},
    {"id": 17, "canonical_name": "rash", "synonyms": ["skin eruption", "skin rash", "dermatitis"]},
    {"id": 18, "canonical_name": "joint_pain", "synonyms": ["arthralgia", "joint ache", "painful joints"]},
    {"id": 19, "canonical_name": "back_pain", "synonyms": ["backache", "lower back pain", "spine pain"]},
    {"id": 20, "canonical_name": "loss_of_appetite", "synonyms": ["anorexia", "no appetite", "reduced hunger"]},
    {"id": 21, "canonical_name": "congestion", "synonyms": ["nasal congestion", "blocked nose", "stuffy head"]},
    {"id": 22, "canonical_name": "sneezing", "synonyms": ["sternutation", "frequent sneezing"]},
    {"id": 23, "canonical_name": "itching", "synonyms": ["pruritus", "itchy skin", "skin itching"]},
    {"id": 24, "canonical_name": "swelling", "synonyms": ["edema", "inflammation", "puffiness"]},
    {"id": 25, "canonical_name": "confusion", "synonyms": ["disorientation", "mental fog", "altered mental state"]},
]


@router.get(
    "/health",
    response_model=HealthResponse,
    summary="Health check",
    description="Check API health status"
)
async def health_check():
    """
    Health check endpoint.
    
    Returns application status.
    """
    return HealthResponse(
        status="healthy",
        app_name=settings.APP_NAME,
        version=settings.APP_VERSION,
        model_loaded=False,  # Gemini AI doesn't use local models
        timestamp=datetime.now().isoformat()
    )


@router.get(
    "/symptoms",
    response_model=SymptomsResponse,
    responses={
        200: {"description": "List of all symptoms"},
        500: {"model": ErrorResponse, "description": "Server error"}
    },
    summary="Get all symptoms",
    description="Retrieve list of common symptoms recognized by the AI"
)
async def get_symptoms():
    """
    Get all available symptoms.
    
    Returns list of common symptoms that Gemini AI can analyze.
    """
    try:
        symptoms = [
            Symptom(
                id=symptom['id'],
                canonical_name=symptom['canonical_name'],
                synonyms=symptom['synonyms']
            )
            for symptom in COMMON_SYMPTOMS
        ]
        
        return SymptomsResponse(
            success=True,
            symptoms=symptoms,
            total=len(symptoms)
        )
        
    except Exception as e:
        logger.error(f"Error fetching symptoms: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch symptoms: {str(e)}"
        )


@router.get(
    "/model/info",
    summary="Get AI model information",
    description="Get information about the Gemini AI model"
)
async def get_model_info():
    """
    Get AI model information.
    
    Returns information about the Gemini AI powering the symptom analysis.
    """
    return {
        "success": True,
        "model_name": "Google Gemini 2.5 Flash",
        "model_type": "Large Language Model (LLM)",
        "provider": "Google AI",
        "capabilities": [
            "Natural language symptom understanding",
            "Medical condition prediction",
            "Medicine recommendations",
            "Dietary advice",
            "Home care suggestions",
            "Urgency assessment"
        ],
        "total_symptoms_recognized": len(COMMON_SYMPTOMS),
        "features": {
            "real_time_analysis": True,
            "multi_symptom_support": True,
            "comprehensive_output": True,
            "evidence_based": True
        }
    }

