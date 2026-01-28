"""
Main FastAPI application
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import logging
from pathlib import Path

from app.core.config import settings
# ML service disabled - using Gemini AI instead
# from app.services.ml_service import ml_service
from app.services.gemini_service import gemini_service
from app.services.google_places_service import google_places_service
from app.api.routes import gemini_prediction, health


# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Lifespan context manager for startup and shutdown events.
    """
    # Startup: Initialize Gemini AI services
    logger.info("Starting up application...")
    
    try:
        # ML service disabled - using Gemini AI for predictions
        # base_dir = Path(__file__).parent.parent
        # ml_service.initialize(
        #     symptoms_json_path=str(base_dir / settings.SYMPTOMS_JSON_PATH),
        #     diseases_json_path=str(base_dir / settings.DISEASES_JSON_PATH),
        #     model_path=str(base_dir / settings.MODEL_PATH),
        #     metadata_path=str(base_dir / settings.METADATA_PATH),
        #     fuzzy_threshold=settings.FUZZY_THRESHOLD
        # )
        
        # Initialize Gemini AI and Google Places services
        logger.info("Initializing Gemini AI service...")
        gemini_service.initialize()
        google_places_service.initialize()
        
        logger.info("✓ Application startup complete")
        
    except Exception as e:
        logger.error(f"Failed to load ML model: {e}")
        raise
    
    yield
    
    # Shutdown
    logger.info("Shutting down application...")


# Create FastAPI app
app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="""
    ## Disease Prediction API
    
    AI-powered disease prediction from free-text symptom descriptions.
    
    ### Features
    - 🔍 NLP-based symptom extraction
    - 🧠 Machine learning disease prediction
    - 💊 Medical suggestions based on severity
    - 📊 Confidence scores for predictions
    
    ### Endpoints
    - `POST /api/v1/predict` - Predict diseases from symptoms
    - `GET /api/v1/health` - Health check
    - `GET /api/v1/symptoms` - List all symptoms
    - `GET /api/v1/model/info` - Model metadata
    
    ### Example Usage
    ```bash
    curl -X POST "http://localhost:8000/api/v1/predict" \\
         -H "Content-Type: application/json" \\
         -d '{"text": "I have fever and headache"}'
    ```
    """,
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc"
)


# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Include routers
app.include_router(gemini_prediction.router)  # Gemini AI-powered endpoint
# app.include_router(prediction.router)  # ML endpoint - DISABLED
app.include_router(health.router)


# Root endpoint
@app.get("/", tags=["Root"])
async def root():
    """
    Root endpoint.
    
    Returns API information and documentation links.
    """
    return {
        "message": "Disease Prediction API - Powered by Gemini AI",
        "version": settings.APP_VERSION,
        "docs": "/docs",
        "health": "/api/v1/health",
        "endpoints": {
            "predict_enhanced": "POST /api/v1/predict-enhanced",
            "health": "GET /api/v1/health"
        },
        "features": [
            "AI-powered symptom analysis",
            "Medicine recommendations",
            "Dietary advice",
            "Doctor finder with location"
        ]
    }


if __name__ == "__main__":
    import uvicorn
    
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.DEBUG
    )
