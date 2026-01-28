# SymptomCheck AI 🏥

> **AI-Powered Symptom Analysis & Disease Prediction System**

A modern, intelligent health application that uses machine learning to analyze symptoms described in natural language and predict potential diseases with confidence scores. Built with React, FastAPI, and Scikit-learn.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.9%2B-blue)
![React](https://img.shields.io/badge/react-18.2.0-61dafb)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-009688)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [How It Works](#how-it-works)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Screenshots](#screenshots)
- [Disclaimer](#disclaimer)
- [License](#license)

---

## 🎯 Overview

SymptomCheck AI is a full-stack machine learning application that helps users understand potential health conditions based on their symptoms. The system:

- **Accepts natural language input** - Users describe symptoms in plain English
- **Uses fuzzy matching** - Handles typos and synonyms intelligently
- **Provides ranked predictions** - Shows multiple possible diseases with confidence scores
- **Offers medical suggestions** - Gives actionable advice for each prediction
- **Features a modern UI** - Responsive, animated, and accessible interface

---

## ✨ Features

### 🤖 Machine Learning
- **Logistic Regression** model trained on symptom-disease mappings
- **Fuzzy string matching** with 75% similarity threshold for typo tolerance
- **Binary feature encoding** for efficient ML inference
- **Confidence scoring** with severity classification (mild, moderate, severe)

### 🎨 User Interface
- **Glassmorphism design** with premium animations
- **Real-time validation** and error handling
- **Animated confidence bars** with color-coded gradients
- **Responsive layout** optimized for mobile and desktop
- **Accessibility features** (ARIA labels, keyboard navigation)

### 🔌 Backend API
- **RESTful API** with FastAPI
- **Pydantic validation** for request/response schemas
- **CORS enabled** for seamless frontend integration
- **Auto-generated documentation** (Swagger UI)
- **Singleton ML service** for efficient model loading

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS 3** - Utility-first styling
- **Axios** - HTTP client
- **Lucide React** - Icon library

### Backend
- **FastAPI** - Modern Python web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation
- **Python 3.9+** - Core language

### Machine Learning
- **Scikit-learn** - ML algorithms
- **Pandas** - Data manipulation
- **NumPy** - Numerical computing
- **FuzzyWuzzy** - String matching
- **Joblib** - Model serialization

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    React Frontend                           │
│                  (http://localhost:5173)                    │
│  - Modern UI with Tailwind CSS                             │
│  - Real-time symptom input validation                      │
│  - Animated result displays                                │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTP/JSON
                       ↓
┌─────────────────────────────────────────────────────────────┐
│               FastAPI Backend                               │
│             (http://localhost:8000)                         │
│  - RESTful API endpoints                                   │
│  - CORS middleware                                         │
│  - Request/response validation                             │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ↓
┌─────────────────────────────────────────────────────────────┐
│              ML Prediction Engine                           │
│  1. Symptom Mapper (Fuzzy matching)                        │
│  2. Feature Encoder (Binary vectors)                       │
│  3. Logistic Regression Model                              │
│  4. Disease Ranker (Confidence scores)                     │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

- **Python 3.9+** installed ([Download](https://www.python.org/downloads/))
- **Node.js 18+** and npm installed ([Download](https://nodejs.org/))
- **Git** (optional, for cloning)

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Train the ML model** (if not already trained)
   ```bash
   cd src
   python train_model.py
   cd ..
   ```
   This creates `models/logistic_regression.pkl` and `models/metadata.json`

4. **Start the backend server**
   ```bash
   python -m uvicorn app.main:app --reload
   ```
   
   ✅ Backend running at: **http://localhost:8000**  
   📚 API docs at: **http://localhost:8000/docs**

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install Node dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   
   ✅ Frontend running at: **http://localhost:5173**

4. **Open your browser**
   
   Navigate to `http://localhost:5173` and start analyzing symptoms!

---

## 🧠 How It Works

### 1. Symptom Extraction
User inputs free-text symptoms (e.g., "I have fever and headache"):

```python
# Fuzzy matching with typo tolerance
"fevr" → "fever" (80% match)
"headach" → "headache" (90% match)
```

### 2. Feature Engineering
Symptoms are converted to binary feature vectors:

```python
# 25 canonical symptoms
[fever, cough, headache, ...] → [1, 0, 1, 0, 0, ...]
```

### 3. ML Prediction
Logistic Regression model predicts diseases:

```python
# Model output
Influenza: 65% confidence
Common Cold: 35% confidence
```

### 4. Ranking & Suggestions
Results are ranked and enriched with medical advice:

```json
{
  "disease": "Influenza",
  "confidence": 0.65,
  "severity": "moderate",
  "suggestion": "Consult a doctor soon..."
}
```

---

## 📡 API Documentation

### Predict Diseases

**Endpoint:** `POST /api/v1/predict`

**Request:**
```json
{
  "text": "I have fever and headache",
  "top_k": 5,
  "min_confidence": 0.01
}
```

**Response:**
```json
{
  "success": true,
  "input_text": "I have fever and headache",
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
      "description": "Viral infection affecting the respiratory system",
      "suggestion": "🏥 Consult a doctor soon. Schedule an appointment within the next few days."
    }
  ],
  "total_predictions": 1
}
```

### Other Endpoints

- **GET** `/api/v1/health` - Health check
- **GET** `/api/v1/symptoms` - List all canonical symptoms
- **GET** `/api/v1/model/info` - Model metadata

**Full API documentation available at:** `http://localhost:8000/docs`

---

## 📁 Project Structure

```
Symptom Checker 2026/
│
├── backend/                 # FastAPI Backend
│   ├── app/
│   │   ├── main.py             # FastAPI application
│   │   ├── core/
│   │   │   └── config.py       # Settings & environment
│   │   ├── models/
│   │   │   └── schemas.py      # Pydantic models
│   │   ├── services/
│   │   │   └── ml_service.py   # ML service singleton
│   │   └── api/
│   │       └── routes/         # API endpoints
│   ├── data/
│   │   ├── symptoms.json       # 25 symptoms + synonyms
│   │   ├── diseases.json       # 10 diseases
│   │   └── training_data.csv   # Training dataset
│   ├── models/                 # Trained ML models
│   ├── src/                    # ML training scripts
│   │   ├── symptom_mapper.py   # Fuzzy matching
│   │   ├── feature_engineering.py
│   │   ├── train_model.py      # Model training
│   │   └── predictor.py        # Prediction engine
│   └── requirements.txt
│
├── frontend/                # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── App.jsx         # Main component
│   │   │   ├── SymptomInput.jsx
│   │   │   ├── ResultCard.jsx
│   │   │   ├── DiseaseCard.jsx
│   │   │   ├── ConfidenceBar.jsx
│   │   │   ├── SymptomChips.jsx
│   │   │   ├── LoadingState.jsx
│   │   │   └── ErrorState.jsx
│   │   ├── services/
│   │   │   └── api.js          # Axios API client
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── README.md                # This file
```

---

## 📸 Screenshots

### Symptom Input
Modern, clean interface with real-time validation and helper tips.

### Analysis Results
Animated display with:
- Detected symptoms (color-coded by confidence)
- Disease predictions (ranked by likelihood)
- Confidence bars (dynamic gradients)
- Medical suggestions (actionable advice)

### Loading State
Premium animated loading screen with multiple icons and progress indicators.

---

## ⚠️ Disclaimer

> **IMPORTANT: FOR EDUCATIONAL PURPOSES ONLY**
>
> This application is a demonstration of machine learning and web development technologies. It is **NOT** intended for actual medical diagnosis or treatment.
>
> **Always consult qualified healthcare professionals for medical concerns.**
>
> The predictions are based on a limited dataset and should not be used to make medical decisions.

---

## 🧪 Development

### Run Tests
```bash
# Backend API tests
cd backend
python test_api.py

# Frontend (add your tests)
cd frontend
npm test
```

### Build for Production
```bash
# Frontend production build
cd frontend
npm run build

# Backend with Gunicorn
pip install gunicorn
gunicorn app.main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Scikit-learn** for machine learning tools
- **FastAPI** for the excellent web framework
- **React** and **Tailwind CSS** for modern UI development
- **Lucide** for beautiful icons

---

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

<div align="center">

**Built with ❤️ using React, FastAPI, and Machine Learning**

*SymptomCheck AI • 2026 • Educational Project*

</div>
