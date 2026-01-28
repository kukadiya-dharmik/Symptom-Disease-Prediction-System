"""
Enhanced prediction endpoint using Gemini AI
"""

from fastapi import APIRouter, HTTPException, status
from app.models.enhanced_schemas import (
    PredictionRequest,
    EnhancedPredictionResponse,
    ErrorResponse,
    DetectedSymptom,
    PossibleCondition,
    Medicine,
    DietaryRecommendations,
    DoctorRecommendation
)
from app.services.gemini_service import gemini_service
from app.services.google_places_service import google_places_service
import logging

logger = logging.getLogger(__name__)

router = APIRouter(tags=["Enhanced Prediction"])


@router.post(
    "/api/v1/predict-enhanced",
    response_model=EnhancedPredictionResponse,
    responses={
        200: {"description": "Successful prediction with comprehensive analysis"},
        400: {"model": ErrorResponse, "description": "Invalid input"},
        500: {"model": ErrorResponse, "description": "Server error"}
    },
    summary="Analyze symptoms with Gemini AI",
    description="Get comprehensive medical analysis including conditions, medicines, diet, and doctor recommendations"
)
async def predict_disease(request: PredictionRequest):
    """
    Comprehensive symptom analysis using Google Gemini AI
    
    Returns:
    - Detected symptoms with confidence
    - Possible medical conditions
    - Suggested medicines (OTC/Prescription)
    - Dietary recommendations (eat/avoid)
    - Doctor recommendations by specialization and location
    - Home care tips and warning signs
    """
    try:
        logger.info(f"Analyzing symptoms: {request.text[:50]}...")
        
        # Get AI analysis from Gemini
        gemini_analysis = gemini_service.analyze_symptoms(request.text)
        
        # Parse detected symptoms
        detected_symptoms = [
            DetectedSymptom(**symptom)
            for symptom in gemini_analysis.get('detected_symptoms', [])
        ]
        
        # Parse possible conditions
        possible_conditions = [
            PossibleCondition(**condition)
            for condition in gemini_analysis.get('possible_conditions', [])
        ]
        
        # Parse medicines
        medicines = [
            Medicine(**med)
            for med in gemini_analysis.get('medicines', [])
        ]
        
        # Parse dietary recommendations
        diet_data = gemini_analysis.get('dietary_recommendations', {})
        dietary_recommendations = DietaryRecommendations(
            foods_to_eat=diet_data.get('foods_to_eat', []),
            foods_to_avoid=diet_data.get('foods_to_avoid', []),
            hydration=diet_data.get('hydration', 'Stay hydrated'),
            general_tips=diet_data.get('general_tips', [])
        )
        
        # Get doctor recommendations
        doctor_recommendations = []
        if request.location:
            specializations = gemini_analysis.get('doctor_specializations', ['General Physician'])
            try:
                places = google_places_service.find_doctors(
                    location=request.location,
                    specializations=specializations
                )
                doctor_recommendations = [
                    DoctorRecommendation(**doctor)
                    for doctor in places
                ]
                logger.info(f"Found {len(doctor_recommendations)} doctor recommendations")
            except Exception as e:
                logger.error(f"Error fetching doctor recommendations: {e}")
        
        # Build response
        response = EnhancedPredictionResponse(
            success=True,
            input_text=request.text,
            detected_symptoms=detected_symptoms,
            possible_conditions=possible_conditions,
            medicines=medicines,
            dietary_recommendations=dietary_recommendations,
            doctor_recommendations=doctor_recommendations,
            doctor_specializations=gemini_analysis.get('doctor_specializations', []),
            urgency_level=gemini_analysis.get('urgency_level', 'medium'),
            when_to_see_doctor=gemini_analysis.get('when_to_see_doctor', 'Consult if symptoms persist'),
            home_care=gemini_analysis.get('home_care', []),
            warning_signs=gemini_analysis.get('warning_signs', [])
        )
        
        logger.info("Prediction completed successfully")
        return response
        
    except Exception as e:
        logger.error(f"Prediction error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Analysis failed: {str(e)}"
        )
