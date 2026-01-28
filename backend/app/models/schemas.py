"""
Pydantic models for API requests and responses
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
        examples=["I have hot body and headache"]
    )
    location: Optional[str] = Field(
        default=None,
        description="User location for doctor recommendations",
        examples=["Mumbai, India"]
    )
    top_k: Optional[int] = Field(
        default=5,
        description="Number of top predictions to return",
        ge=1,
        le=10
    )
    min_confidence: Optional[float] = Field(
        default=0.01,
        description="Minimum confidence threshold",
        ge=0.0,
        le=1.0
    )


class MappedSymptom(BaseModel):
    """Detected symptom with match confidence"""
    
    symptom: str = Field(..., description="Canonical symptom name")
    match_score: int = Field(..., description="Match confidence percentage (0-100)")


class DiseasePrediction(BaseModel):
    """Single disease prediction"""
    
    disease: str = Field(..., description="Disease name")
    confidence: float = Field(..., description="Prediction confidence (0-1)")
    severity: str = Field(..., description="Disease severity level")
    description: str = Field(..., description="Disease description")
    suggestion: str = Field(..., description="Medical suggestion")


class PredictionResponse(BaseModel):
    """Response model for disease prediction"""
    
    success: bool = Field(..., description="Whether prediction was successful")
    input_text: str = Field(..., description="Original input text")
    detected_symptoms: List[MappedSymptom] = Field(
        ..., 
        description="Symptoms detected from input text"
    )
    predictions: List[DiseasePrediction] = Field(
        ..., 
        description="Predicted diseases with confidence scores"
    )
    total_predictions: int = Field(..., description="Number of predictions returned")


class ErrorResponse(BaseModel):
    """Error response model"""
    
    success: bool = Field(default=False)
    error: str = Field(..., description="Error message")
    detail: Optional[str] = Field(None, description="Additional error details")


class HealthResponse(BaseModel):
    """Health check response"""
    
    status: str = Field(..., description="Service status")
    app_name: str = Field(..., description="Application name")
    version: str = Field(..., description="Application version")
    model_loaded: bool = Field(..., description="Whether ML model is loaded")
    timestamp: str = Field(..., description="Current timestamp")


class Symptom(BaseModel):
    """Symptom information"""
    
    id: int
    canonical_name: str
    synonyms: List[str]


class SymptomsResponse(BaseModel):
    """Response for symptoms list"""
    
    success: bool = Field(default=True)
    symptoms: List[Symptom]
    total: int
