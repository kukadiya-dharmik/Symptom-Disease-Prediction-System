# Symptom-Based Disease Prediction Backend

Complete ML backend for predicting diseases from free-text symptoms with typo tolerance.

## Features

✅ **Free-text symptom processing** - Understands natural language like "I have hot body and headch"  
✅ **Typo-tolerant matching** - Uses fuzzy string matching (Levenshtein distance)  
✅ **Synonym dictionary** - 25 canonical symptoms with 100+ synonyms  
✅ **Binary feature encoding** - Converts symptoms to ML-ready vectors  
✅ **Dual ML models** - Naive Bayes & Logistic Regression  
✅ **Confidence scores** - Probability-based disease rankings  

## Quick Start

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Train Models

```bash
cd src
python train_model.py
```

This will:
- Load training data (45 samples, 10 diseases)
- Train Naive Bayes and Logistic Regression models
- Evaluate with cross-validation
- Save models to `backend/models/`

### 3. Run Predictions

```bash
python demo.py
```

Or use the prediction engine directly:

```python
from predictor import DiseasePredictionEngine

# Initialize engine
engine = DiseasePredictionEngine(
    symptoms_json_path='../data/symptoms.json',
    diseases_json_path='../data/diseases.json',
    model_path='../models/logistic_regression.pkl',
    metadata_path='../models/metadata.json'
)

# Predict from free text
result = engine.predict_from_text("I have hot body and headch")

print(result['predictions'])
# Output:
# [
#   {'disease': 'Influenza', 'confidence': 0.65, 'severity': 'moderate'},
#   {'disease': 'Common Cold', 'confidence': 0.25, 'severity': 'mild'},
#   ...
# ]
```

## Project Structure

```
backend/
├── data/
│   ├── symptoms.json          # Symptom dictionary with synonyms
│   ├── diseases.json          # Disease metadata
│   └── training_data.csv      # Training dataset (25 features × 45 samples)
│
├── src/
│   ├── symptom_mapper.py      # Free-text → canonical symptoms
│   ├── feature_engineering.py # Symptoms → binary vectors
│   ├── train_model.py         # Model training pipeline
│   ├── predictor.py           # End-to-end prediction engine
│   └── demo.py                # Interactive demo
│
├── models/                    # Saved models (created after training)
│   ├── naive_bayes.pkl
│   ├── logistic_regression.pkl
│   └── metadata.json
│
└── requirements.txt           # Python dependencies
```

## System Architecture

```
User Input (Free Text)
        ↓
┌───────────────────┐
│ Symptom Mapper    │  • Text preprocessing
│                   │  • N-gram extraction
│                   │  • Fuzzy matching (80% threshold)
│                   │  • Synonym resolution
└────────┬──────────┘
         │ ["fever", "headache"]
         ↓
┌───────────────────┐
│ Feature Encoder   │  • Binary vector encoding
│                   │  • [1,1,0,0,0,...] (25 features)
└────────┬──────────┘
         │
         ↓
┌───────────────────┐
│ ML Model          │  • Naive Bayes or Logistic Regression
│ (Scikit-learn)    │  • Probability predictions
└────────┬──────────┘
         │
         ↓
┌───────────────────┐
│ Post-processing   │  • Rank by confidence
│                   │  • Filter low-confidence (<1%)
│                   │  • Enrich with disease metadata
└────────┬──────────┘
         │
         ↓
    Predictions
[
  {disease: "Influenza", confidence: 0.87},
  {disease: "Common Cold", confidence: 0.65}
]
```

## Dataset Format

### Training Data (`training_data.csv`)

Binary matrix where:
- **Rows** = Disease samples
- **Columns** = Symptoms (one-hot encoded)
- **Last column** = Disease label

Example:
```csv
fever,headache,cough,fatigue,...,disease
1,1,1,1,...,Influenza
0,0,1,0,...,Common Cold
1,0,0,1,...,COVID-19
```

### Symptoms Dictionary (`symptoms.json`)

```json
{
  "symptoms": [
    {
      "id": 0,
      "canonical_name": "fever",
      "synonyms": ["high temperature", "hot body", "pyrexia", ...]
    },
    ...
  ]
}
```

### Diseases Database (`diseases.json`)

```json
{
  "diseases": [
    {
      "id": 0,
      "name": "Common Cold",
      "description": "Viral upper respiratory tract infection",
      "severity": "mild"
    },
    ...
  ]
}
```

## How It Works

### 1. Symptom Mapping (Typo-Tolerant)

**Input:** `"I have hot body and headch"`

**Process:**
1. Text preprocessing: Remove filler words → `"hot body headch"`
2. N-gram extraction: `["hot", "body", "hot body", "headch"]`
3. Fuzzy matching:
   - `"hot body"` → `"hot body"` (synonym of fever) → **fever** ✓
   - `"headch"` → `"headache"` (82% match) → **headache** ✓

**Output:** `["fever", "headache"]`

### 2. Feature Encoding

**Input:** `["fever", "headache"]`

**Process:**
- Create zero vector: `[0, 0, 0, ..., 0]` (length 25)
- Set fever (index 0) to 1: `[1, 0, 0, ..., 0]`
- Set headache (index 1) to 1: `[1, 1, 0, ..., 0]`

**Output:** `[1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]`

### 3. Model Prediction

**Input:** Binary feature vector

**Process:**
- Logistic Regression computes probabilities for all 10 diseases
- Sort by probability (descending)
- Filter predictions < 1% confidence

**Output:**
```python
[
  {'disease': 'Influenza', 'confidence': 0.45, 'severity': 'moderate'},
  {'disease': 'Common Cold', 'confidence': 0.35, 'severity': 'mild'},
  {'disease': 'Migraine', 'confidence': 0.12, 'severity': 'moderate'}
]
```

## Model Performance

After training on 45 samples (80/20 train/test split):

| Model | Accuracy | F1 Score | Notes |
|-------|----------|----------|-------|
| **Logistic Regression** | ~85-95% | ~0.85 | Best for multi-class, handles class imbalance |
| **Naive Bayes** | ~75-85% | ~0.75 | Fast, good for sparse features |

*Note: Performance depends on training data distribution*

## API Reference

### SymptomMapper

```python
mapper = SymptomMapper('symptoms.json', fuzzy_threshold=80)

# Map free text
symptoms = mapper.map_text_to_symptoms("hot body and cough")
# Returns: ['fever', 'cough']

# With confidence scores
symptoms = mapper.map_text_to_symptoms("hot body", return_scores=True)
# Returns: [('fever', 100)]
```

### FeatureEncoder

```python
encoder = FeatureEncoder(mapper)

# Encode symptom list
vector = encoder.encode_symptoms(['fever', 'cough'])
# Returns: numpy array [1,0,1,0,...]

# Encode free text directly
vector = encoder.encode_text("I have fever")
# Returns: numpy array [1,0,0,0,...]

# Decode vector back to symptoms
symptoms = encoder.decode_vector(vector)
# Returns: ['fever', 'cough']
```

### DiseasePredictionEngine

```python
engine = DiseasePredictionEngine(
    symptoms_json_path='symptoms.json',
    diseases_json_path='diseases.json',
    model_path='logistic_regression.pkl',
    metadata_path='metadata.json'
)

# Predict from free text
result = engine.predict_from_text(
    text="hot body and headache",
    top_k=5,
    min_confidence=0.01
)

# Predict from symptom list
result = engine.predict_from_symptoms(
    symptom_list=['fever', 'cough', 'fatigue'],
    top_k=3
)
```

## Extending the System

### Add New Symptoms

Edit `data/symptoms.json`:

```json
{
  "id": 25,
  "canonical_name": "back_pain",
  "synonyms": ["backache", "pain in back", "spine pain"]
}
```

### Add Training Data

Add rows to `data/training_data.csv`:

```csv
fever,headache,cough,...,back_pain,disease
0,1,0,...,1,Lower Back Strain
```

### Retrain Models

```bash
python src/train_model.py
```

## Testing

Each module has standalone tests:

```bash
# Test symptom mapping
python src/symptom_mapper.py

# Test feature encoding
python src/feature_engineering.py

# Test prediction engine
python src/predictor.py
```

## Limitations & Future Improvements

**Current Limitations:**
- Small training dataset (45 samples, 10 diseases)
- Binary features only (no symptom intensity/duration)
- No user history or demographics

**Planned Improvements:**
- [ ] Expand to 100+ diseases with more training data
- [ ] Add symptom severity levels (mild/moderate/severe)
- [ ] Include patient age/gender as features
- [ ] Deploy as FastAPI REST API
- [ ] Add model explainability (SHAP/LIME)

## License

Educational/Research use only. Not for medical diagnosis.

## Disclaimer

⚠️ **This system is for educational purposes only.**  
**DO NOT use for actual medical diagnosis.**  
Always consult qualified healthcare professionals for medical concerns.
