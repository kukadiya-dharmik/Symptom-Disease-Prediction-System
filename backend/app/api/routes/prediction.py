"""
Prediction API endpoints
"""

from fastapi import APIRouter, HTTPException, status
from app.models.schemas import (
    PredictionRequest,
    PredictionResponse,
    ErrorResponse,
    MappedSymptom,
    DiseasePrediction
)
from app.services.ml_service import ml_service
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1", tags=["Prediction"])


def generate_suggestion(disease: str, severity: str, confidence: float) -> str:
    """
    Generate medical suggestion based on prediction.
    """
    suggestions = {
        "severe": "⚠️ Seek immediate medical attention. This could be a serious condition.",
        "moderate": "🏥 Consult a doctor soon. Schedule an appointment within the next few days.",
        "mild": "💊 Monitor symptoms. Consider over-the-counter remedies if symptoms persist."
    }
    
    base_suggestion = suggestions.get(severity, "Consult a healthcare professional.")
    
    if confidence < 0.3:
        base_suggestion = f"⚡ Low confidence prediction. {base_suggestion}"
    elif confidence > 0.7:
        base_suggestion = f"✓ High confidence prediction. {base_suggestion}"
    
    return base_suggestion


@router.post(
    "/predict",
    response_model=PredictionResponse,
    responses={
        200: {"description": "Successful prediction"},
        400: {"model": ErrorResponse, "description": "Invalid request"},
        500: {"model": ErrorResponse, "description": "Server error"}
    },
    summary="Predict diseases from symptoms",
    description="Accepts free-text symptom description and returns predicted diseases"
)
async def predict_disease(request: PredictionRequest):
    """
    Predict diseases from free-text symptoms.
    """
    try:
        logger.info(f"Prediction request: '{request.text}'")
        
        # Get prediction from ML service
        result = ml_service.predict_from_text(
            text=request.text,
            top_k=request.top_k or 5,
            min_confidence=request.min_confidence or 0.01
        )
        
        # Check if successful
        if not result.get('success', False):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=result.get('error', 'Prediction failed')
            )
        
        # Map detected symptoms
        detected_symptoms = [
            MappedSymptom(
                symptom=sym['symptom'],
                match_score=sym['match_score']
            )
            for sym in result.get('mapped_symptoms', [])
        ]
        
        # Map predictions with suggestions
        predictions = [
            DiseasePrediction(
                disease=pred['disease'],
                confidence=pred['confidence'],
                severity=pred['severity'],
                description=pred['description'],
                suggestion=generate_suggestion(
                    pred['disease'],
                    pred['severity'],
                    pred['confidence']
                )
            )
            for pred in result.get('predictions', [])
        ]
        
        # Build response
        response = PredictionResponse(
            success=True,
            input_text=result['input_text'],
            detected_symptoms=detected_symptoms,
            predictions=predictions,
            total_predictions=len(predictions)
        )
        
        logger.info(f"Prediction successful: {len(predictions)} diseases predicted")
        
        return response
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Prediction error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Internal server error: {str(e)}"
        )
