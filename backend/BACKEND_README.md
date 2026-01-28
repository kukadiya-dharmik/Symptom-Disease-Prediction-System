# Backend ML System - Complete

This directory contains the complete machine learning backend for disease prediction.

## What's Included

✅ **Data Files** (`data/`)
- `symptoms.json` - 25 symptoms with 100+ synonyms
- `diseases.json` - 10 diseases with metadata
- `training_data.csv` - 45 training samples

✅ **ML Pipeline** (`src/`)
- `symptom_mapper.py` - Free-text to canonical symptom mapping
- `feature_engineering.py` - Binary vector encoding
- `train_model.py` - Model training (Naive Bayes + Logistic Regression)
- `predictor.py` - End-to-end prediction engine
- `demo.py` - Interactive demonstration

✅ **Models** (`models/` - created after training)
- Saved trained models + metadata

## Quick Start

```bash
# 1. Install dependencies
pip install -r requirements.txt

# 2. Train models
cd src
python train_model.py

# 3. Run demo
python demo.py
```

## Key Features

🔹 **Typo-Tolerant**: "headch" → "headache" (fuzzy matching)  
🔹 **Synonym Support**: "hot body" → "fever"  
🔹 **Free-Text Input**: Natural language processing  
🔹 **Binary Encoding**: Scikit-learn compatible features  
🔹 **Dual Models**: Naive Bayes & Logistic Regression  
🔹 **Confidence Scores**: Probabilistic predictions

## Example Usage

```python
from predictor import DiseasePredictionEngine

engine = DiseasePredictionEngine(
    symptoms_json_path='../data/symptoms.json',
    diseases_json_path='../data/diseases.json',
    model_path='../models/logistic_regression.pkl',
    metadata_path='../models/metadata.json'
)

result = engine.predict_from_text("I have hot body and headch")

# Output:
# {
#   'success': True,
#   'mapped_symptoms': [
#     {'symptom': 'fever', 'match_score': 100},
#     {'symptom': 'headache', 'match_score': 82}
#   ],
#   'predictions': [
#     {'disease': 'Influenza', 'confidence': 0.65, ...},
#     {'disease': 'Common Cold', 'confidence': 0.25, ...}
#   ]
# }
```

See `README.md` for full documentation.
