"""
Configuration settings for the FastAPI application
"""

from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    """Application settings"""
    
    # Application
    APP_NAME: str = "Disease Prediction API"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = True
    
    # CORS
    CORS_ORIGINS: str = "http://localhost:3000,http://localhost:5173,http://127.0.0.1:3000,http://127.0.0.1:5173"
    
    @property
    def cors_origins_list(self) -> List[str]:
        """Parse CORS origins as list"""
        if isinstance(self.CORS_ORIGINS, str):
            return [origin.strip() for origin in self.CORS_ORIGINS.split(',')]
        return self.CORS_ORIGINS
    
    # ML Model Paths
    SYMPTOMS_JSON_PATH: str = "data/symptoms.json"
    DISEASES_JSON_PATH: str = "data/diseases.json"
    MODEL_PATH: str = "models/logistic_regression.pkl"
    METADATA_PATH: str = "models/metadata.json"
    
    # Prediction Settings
    FUZZY_THRESHOLD: int = 75
    TOP_K_PREDICTIONS: int = 5
    MIN_CONFIDENCE: float = 0.01
    
    # Google API Keys
    GEMINI_API_KEY: str = ""
    GOOGLE_PLACES_API_KEY: str = ""
    
    class Config:
        env_file = ".env"
        case_sensitive = True


# Global settings instance
settings = Settings()
