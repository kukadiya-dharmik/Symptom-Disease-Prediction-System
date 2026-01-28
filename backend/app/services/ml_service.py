"""
ML Service: Manages model loading and predictions
"""

import sys
import os
from pathlib import Path

# Add src directory to Python path
src_path = Path(__file__).parent.parent.parent / "src"
sys.path.insert(0, str(src_path))

from predictor import DiseasePredictionEngine
from typing import Dict, List
import logging

logger = logging.getLogger(__name__)


class MLService:
    """
    Singleton service for ML model operations
    """
    
    _instance = None
    _engine = None
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(MLService, cls).__new__(cls)
        return cls._instance
    
    def initialize(
        self,
        symptoms_json_path: str,
        diseases_json_path: str,
        model_path: str,
        metadata_path: str,
        fuzzy_threshold: int = 75
    ):
        """
        Initialize the ML prediction engine.
        
        Args:
            symptoms_json_path: Path to symptoms.json
            diseases_json_path: Path to diseases.json
            model_path: Path to trained model
            metadata_path: Path to model metadata
            fuzzy_threshold: Fuzzy matching threshold
        """
        try:
            logger.info("Initializing ML prediction engine...")
            
            self._engine = DiseasePredictionEngine(
                symptoms_json_path=symptoms_json_path,
                diseases_json_path=diseases_json_path,
                model_path=model_path,
                metadata_path=metadata_path,
                fuzzy_threshold=fuzzy_threshold
            )
            
            logger.info("✓ ML prediction engine loaded successfully")
            
        except Exception as e:
            logger.error(f"Failed to initialize ML engine: {e}")
            raise
    
    def is_loaded(self) -> bool:
        """Check if model is loaded"""
        return self._engine is not None
    
    def predict_from_text(
        self,
        text: str,
        top_k: int = 5,
        min_confidence: float = 0.01
    ) -> Dict:
        """
        Predict diseases from free text.
        
        Args:
            text: Free text input
            top_k: Number of top predictions
            min_confidence: Minimum confidence threshold
            
        Returns:
            Prediction result dictionary
        """
        if not self.is_loaded():
            raise RuntimeError("ML model not loaded. Call initialize() first.")
        
        return self._engine.predict_from_text(
            text=text,
            top_k=top_k,
            min_confidence=min_confidence
        )
    
    def get_symptoms(self) -> List[Dict]:
        """Get all available symptoms"""
        if not self.is_loaded():
            raise RuntimeError("ML model not loaded. Call initialize() first.")
        
        return self._engine.mapper.symptoms_data
    
    def get_model_info(self) -> Dict:
        """Get model metadata"""
        if not self.is_loaded():
            raise RuntimeError("ML model not loaded. Call initialize() first.")
        
        return self._engine.metadata


# Global ML service instance
ml_service = MLService()
