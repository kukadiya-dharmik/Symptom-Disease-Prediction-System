# FastAPI Backend - Quick Start Guide

## Overview

Production-ready FastAPI backend for disease prediction with:
- ✅ RESTful API endpoints
- ✅ NLP symptom extraction
- ✅ ML disease prediction
- ✅ CORS enabled for React frontend
- ✅ Swagger/OpenAPI documentation
- ✅ Pydantic validation

## Project Structure

```
backend/
├── app/
│   ├── main.py                    # FastAPI application entry point
│   ├── core/
│   │   └── config.py              # Configuration settings
│   ├── models/
│   │   └── schemas.py             # Pydantic request/response models
│   ├── services/
│   │   └── ml_service.py          # ML model service (singleton)
│   └── api/
│       └── routes/
│           ├── prediction.py      # /predict endpoint
│           └── health.py          # Health & metadata endpoints
│
├── data/                          # Symptom and disease data
├── models/                        # Trained ML models
├── src/                           # ML pipeline code
├── requirements.txt
└── .env.example
```

## Quick Start

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Environment

```bash
# Copy example env file
cp .env.example .env

# Edit .env if needed (optional)
```

### 3. Run Server

```bash
# From backend directory
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Or use Python directly:

```bash
python app/main.py
```

### 4. Access API

- **API Docs (Swagger)**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **Health Check**: http://localhost:8000/api/v1/health

## API Endpoints

### 1. POST /api/v1/predict

Predict diseases from free-text symptoms.

**Request:**
```json
{
  "text": "I have hot body and headache",
  "top_k": 5,
  "min_confidence": 0.01
}
```

**Response:**
```json
{
  "success": true,
  "input_text": "I have hot body and headache",
  "detected_symptoms": [
    {
      "symptom": "fever",
      "match_score": 100
    },
    {
      "symptom": "headache",
      "match_score": 82
    }
  ],
  "predictions": [
    {
      "disease": "Influenza",
      "confidence": 0.65,
      "severity": "moderate",
      "description": "Viral infection affecting respiratory system",
      "suggestion": "🏥 Consult a doctor soon. Schedule an appointment within the next few days."
    }
  ],
  "total_predictions": 1
}
```

**cURL Example:**
```bash
curl -X POST "http://localhost:8000/api/v1/predict" \
     -H "Content-Type: application/json" \
     -d '{"text": "I have fever and cough"}'
```

**Python Example:**
```python
import requests

response = requests.post(
    "http://localhost:8000/api/v1/predict",
    json={"text": "I have fever and cough"}
)

data = response.json()
print(data['predictions'])
```

**JavaScript/React Example:**
```javascript
const response = await fetch('http://localhost:8000/api/v1/predict', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text: 'I have fever and cough' })
});

const data = await response.json();
console.log(data.predictions);
```

---

### 2. GET /api/v1/health

Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "app_name": "Disease Prediction API",
  "version": "1.0.0",
  "model_loaded": true,
  "timestamp": "2026-01-28T09:07:44+05:30"
}
```

---

### 3. GET /api/v1/symptoms

Get all available symptoms.

**Response:**
```json
{
  "success": true,
  "symptoms": [
    {
      "id": 0,
      "canonical_name": "fever",
      "synonyms": ["high temperature", "hot body", "pyrexia", ...]
    },
    ...
  ],
  "total": 25
}
```

---

### 4. GET /api/v1/model/info

Get ML model metadata.

**Response:**
```json
{
  "feature_names": ["fever", "headache", "cough", ...],
  "disease_names": ["Common Cold", "Influenza", ...],
  "num_features": 25,
  "num_diseases": 10,
  "best_model": "logistic_regression",
  "training_date": "2026-01-28T08:56:49+05:30"
}
```

---

## Features

### 🔹 CORS Configuration

CORS is enabled for common frontend development ports:
- `http://localhost:3000` (React default)
- `http://localhost:5173` (Vite default)
- `http://127.0.0.1:3000`
- `http://127.0.0.1:5173`

Configure additional origins in `.env`:
```env
CORS_ORIGINS=http://localhost:3000,http://localhost:5173,https://yourdomain.com
```

### 🔹 Pydantic Validation

All requests and responses are validated with Pydantic:
- Automatic data validation
- Type checking
- Error messages
- API documentation

### 🔹 ML Service (Singleton)

ML model is loaded once at startup and cached in memory:
- Fast predictions (no disk I/O)
- Thread-safe singleton pattern
- Automatic initialization on startup

### 🔹 Error Handling

Comprehensive error handling with proper HTTP status codes:
- `400 Bad Request` - Invalid input
- `500 Internal Server Error` - Server errors
- Detailed error messages

### 🔹 Logging

Structured logging for debugging and monitoring:
```
2026-01-28 09:07:44 - app.main - INFO - Starting up application...
2026-01-28 09:07:44 - app.services.ml_service - INFO - ✓ ML prediction engine loaded
2026-01-28 09:07:45 - app.api.routes.prediction - INFO - Prediction request: 'fever'
```

---

## Configuration

Edit `.env` file for custom configuration:

```env
# Application
APP_NAME=Disease Prediction API
APP_VERSION=1.0.0
DEBUG=True

# CORS
CORS_ORIGINS=http://localhost:3000,http://localhost:5173

# ML Paths
SYMPTOMS_JSON_PATH=data/symptoms.json
DISEASES_JSON_PATH=data/diseases.json
MODEL_PATH=models/logistic_regression.pkl
METADATA_PATH=models/metadata.json

# Prediction
FUZZY_THRESHOLD=75
TOP_K_PREDICTIONS=5
MIN_CONFIDENCE=0.01
```

---

## Testing

### Manual Testing with Swagger

1. Go to http://localhost:8000/docs
2. Click on `/api/v1/predict`
3. Click "Try it out"
4. Enter test data:
   ```json
   {
     "text": "I have fever and cough"
   }
   ```
5. Click "Execute"

### Testing with cURL

```bash
# Health check
curl http://localhost:8000/api/v1/health

# Predict
curl -X POST http://localhost:8000/api/v1/predict \
  -H "Content-Type: application/json" \
  -d '{"text": "stomach pain and nausea"}'

# Get symptoms
curl http://localhost:8000/api/v1/symptoms
```

### Testing with Python

```python
import requests

# Health check
health = requests.get('http://localhost:8000/api/v1/health')
print(health.json())

# Prediction
prediction = requests.post(
    'http://localhost:8000/api/v1/predict',
    json={'text': 'I have fever, cough, and body ache'}
)
print(prediction.json())
```

---

## Production Deployment

### Using Gunicorn

```bash
pip install gunicorn

gunicorn app.main:app \
  --workers 4 \
  --worker-class uvicorn.workers.UvicornWorker \
  --bind 0.0.0.0:8000
```

### Using Docker

```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

---

## Integration with React

### Using Axios

```javascript
// api/diseaseApi.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api/v1';

export const predictDisease = async (text) => {
  const response = await axios.post(`${API_BASE_URL}/predict`, { text });
  return response.data;
};

export const getSymptoms = async () => {
  const response = await axios.get(`${API_BASE_URL}/symptoms`);
  return response.data;
};

// Usage in component
import { predictDisease } from './api/diseaseApi';

const handlePredict = async () => {
  const result = await predictDisease(userInput);
  console.log(result.predictions);
};
```

### Using Fetch

```javascript
const predictDisease = async (text) => {
  const response = await fetch('http://localhost:8000/api/v1/predict', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });
  return response.json();
};
```

---

## API Response Models

### PredictionResponse

```typescript
interface PredictionResponse {
  success: boolean;
  input_text: string;
  detected_symptoms: MappedSymptom[];
  predictions: DiseasePrediction[];
  total_predictions: number;
}

interface MappedSymptom {
  symptom: string;
  match_score: number;  // 0-100
}

interface DiseasePrediction {
  disease: string;
  confidence: number;    // 0-1
  severity: "mild" | "moderate" | "severe";
  description: string;
  suggestion: string;
}
```

---

## Troubleshooting

### Model not loading

```bash
# Make sure models are trained
cd src
python train_model.py
```

### CORS errors

Add your frontend URL to `.env`:
```env
CORS_ORIGINS=http://localhost:3000,https://yourfrontend.com
```

### Port already in use

Change port:
```bash
uvicorn app.main:app --port 8001
```

---

## Summary

✅ **FastAPI backend complete and ready**
- POST `/api/v1/predict` - Disease prediction
- GET `/api/v1/health` - Health check
- GET `/api/v1/symptoms` - Symptom list
- GET `/api/v1/model/info` - Model metadata

✅ **Production features**
- CORS enabled
- Pydantic validation
- Swagger documentation
- Error handling
- Logging
- Singleton ML service

✅ **Ready for React integration**
- CORS configured for React dev servers
- JSON responses
- RESTful design
