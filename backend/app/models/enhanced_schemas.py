"""
Enhanced Pydantic models for Gemini-powered API responses
"""

from pydantic import BaseModel, Field
from typing import List, Optional


class PredictionRequest(BaseModel):
    """Request model for disease prediction"""
    
    text: str = Field(
        ...,
        description="Free-text description of symptoms",
        min_length=1,
        max_length=500,
        examples=["I have fever and headache"]
    )
    location: Optional[str] = Field(
        default=None,
        description="User location for doctor recommendations",
        examples=["Mumbai, India"]
    )


class DetectedSymptom(BaseModel):
    """Individual detected symptom"""
    symptom: str
    confidence: int  # 0-100


class PossibleCondition(BaseModel):
    """Possible medical condition"""
    condition: str
    confidence: int  # 0-100
    severity: str  # mild, moderate, severe
    description: str
    common_in: Optional[str] = None


class Medicine(BaseModel):
    """Medicine recommendation"""
    name: str
    purpose: str
    dosage: str
    type: str  # OTC or Prescription
    warnings: Optional[str] = None


class DietaryRecommendations(BaseModel):
    """Dietary advice"""
    foods_to_eat: List[str]
    foods_to_avoid: List[str]
    hydration: str
    general_tips: List[str]


class DoctorRecommendation(BaseModel):
    """Doctor/Hospital information"""
    name: str
    address: str
    specialization: str
    rating: float = 0
    total_ratings: int = 0
    open_now: Optional[bool] = None
    location: Optional[dict] = None


class EnhancedPredictionResponse(BaseModel):
    """Enhanced response with Gemini AI analysis"""
    
    success: bool = True
    input_text: str
    detected_symptoms: List[DetectedSymptom]
    possible_conditions: List[PossibleCondition]
    medicines: List[Medicine]
    dietary_recommendations: DietaryRecommendations
    doctor_recommendations: List[DoctorRecommendation]
    doctor_specializations: List[str]
    urgency_level: str  # low, medium, high, emergency
    when_to_see_doctor: str
    home_care: List[str]
    warning_signs: List[str]


class ErrorResponse(BaseModel):
    """Error response model"""
    
    success: bool = Field(default=False)
    error: str = Field(..., description="Error message")
    detail: Optional[str] = Field(None, description="Additional error details")
