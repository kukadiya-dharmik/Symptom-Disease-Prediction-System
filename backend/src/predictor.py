"""
Disease Predictor: Load trained models and make predictions from free text
"""

import json
import joblib
import numpy as np
from typing import List, Dict, Tuple
from symptom_mapper import SymptomMapper
from feature_engineering import FeatureEncoder


class DiseasePredictionEngine:
    """
    End-to-end prediction engine that:
    1. Maps free text to symptoms
    2. Encodes symptoms to binary vector
    3. Predicts diseases using trained models
    4. Returns ranked predictions with confidence scores
    """
    
    def __init__(
        self, 
        symptoms_json_path: str,
        diseases_json_path: str,
        model_path: str,
        metadata_path: str,
        fuzzy_threshold: int = 75
    ):
        """
        Initialize prediction engine.
        
        Args:
            symptoms_json_path: Path to symptoms.json
            diseases_json_path: Path to diseases.json
            model_path: Path to trained model .pkl file
            metadata_path: Path to model metadata.json
            fuzzy_threshold: Fuzzy matching threshold for symptom mapping
        """
        # Load components
        self.mapper = SymptomMapper(symptoms_json_path, fuzzy_threshold)
        self.encoder = FeatureEncoder(self.mapper)
        self.model = self._load_model(model_path)
        self.metadata = self._load_metadata(metadata_path)
        self.diseases_info = self._load_diseases(diseases_json_path)
        
        print(f"✓ Disease Prediction Engine initialized")
        print(f"✓ Model: {self.metadata.get('best_model', 'Unknown')}")
        print(f"✓ Features: {self.metadata['num_features']}")
        print(f"✓ Diseases: {self.metadata['num_diseases']}")
    
    def _load_model(self, path: str):
        """Load trained model from disk."""
        return joblib.load(path)
    
    def _load_metadata(self, path: str) -> Dict:
        """Load model metadata."""
        with open(path, 'r') as f:
            return json.load(f)
    
    def _load_diseases(self, path: str) -> Dict[str, Dict]:
        """
        Load disease information.
        
        Returns:
            Dict mapping disease_name -> disease_info
        """
        with open(path, 'r') as f:
            data = json.load(f)
        
        diseases_dict = {}
        for disease in data['diseases']:
            diseases_dict[disease['name']] = disease
        
        return diseases_dict
    
    def predict_from_text(
        self, 
        text: str, 
        top_k: int = 5,
        min_confidence: float = 0.01
    ) -> Dict:
        """
        Predict diseases from free text input.
        
        Args:
            text: Free text input (e.g., "I have hot body and headch")
            top_k: Number of top predictions to return
            min_confidence: Minimum confidence threshold
            
        Returns:
            Dict containing predictions and metadata
        """
        # Step 1: Map text to symptoms
        mapped_symptoms = self.mapper.map_text_to_symptoms(text, return_scores=True)
        
        if not mapped_symptoms:
            return {
                'success': False,
                'error': 'No valid symptoms detected in input text',
                'input_text': text,
                'mapped_symptoms': []
            }
        
        symptom_names = [s[0] for s in mapped_symptoms]
        
        # Step 2: Encode to binary vector
        feature_vector = self.encoder.encode_symptoms(symptom_names)
        
        # Step 3: Get predictions with probabilities
        if hasattr(self.model, 'predict_proba'):
            probabilities = self.model.predict_proba([feature_vector])[0]
        else:
            # Fallback if model doesn't support probabilities
            prediction = self.model.predict([feature_vector])[0]
            disease_names = self.metadata['disease_names']
            probabilities = np.zeros(len(disease_names))
            pred_idx = disease_names.index(prediction)
            probabilities[pred_idx] = 1.0
        
        # Step 4: Rank and filter predictions
        disease_names = self.metadata['disease_names']
        predictions = []
        
        for disease_name, prob in zip(disease_names, probabilities):
            if prob >= min_confidence:
                disease_info = self.diseases_info.get(disease_name, {})
                
                predictions.append({
                    'disease': disease_name,
                    'confidence': float(prob),
                    'severity': disease_info.get('severity', 'unknown'),
                    'description': disease_info.get('description', 'No description available')
                })
        
        # Sort by confidence (descending)
        predictions.sort(key=lambda x: x['confidence'], reverse=True)
        
        # Take top K
        predictions = predictions[:top_k]
        
        # Step 5: Format result
        result = {
            'success': True,
            'input_text': text,
            'mapped_symptoms': [
                {'symptom': s[0], 'match_score': s[1]} 
                for s in mapped_symptoms
            ],
            'feature_vector': feature_vector.tolist(),
            'predictions': predictions,
            'total_predictions': len(predictions)
        }
        
        return result
    
    def predict_from_symptoms(
        self,
        symptom_list: List[str],
        top_k: int = 5,
        min_confidence: float = 0.01
    ) -> Dict:
        """
        Predict diseases from a list of canonical symptom names.
        
        Args:
            symptom_list: List of canonical symptom names
            top_k: Number of top predictions to return
            min_confidence: Minimum confidence threshold
            
        Returns:
            Dict containing predictions and metadata
        """
        # Validate symptoms
        validation = self.mapper.validate_symptoms(symptom_list)
        
        if not validation['valid']:
            return {
                'success': False,
                'error': 'No valid symptoms provided',
                'invalid_symptoms': validation['invalid']
            }
        
        # Encode symptoms
        feature_vector = self.encoder.encode_symptoms(validation['valid'])
        
        # Get predictions
        if hasattr(self.model, 'predict_proba'):
            probabilities = self.model.predict_proba([feature_vector])[0]
        else:
            prediction = self.model.predict([feature_vector])[0]
            disease_names = self.metadata['disease_names']
            probabilities = np.zeros(len(disease_names))
            pred_idx = disease_names.index(prediction)
            probabilities[pred_idx] = 1.0
        
        # Rank predictions
        disease_names = self.metadata['disease_names']
        predictions = []
        
        for disease_name, prob in zip(disease_names, probabilities):
            if prob >= min_confidence:
                disease_info = self.diseases_info.get(disease_name, {})
                
                predictions.append({
                    'disease': disease_name,
                    'confidence': float(prob),
                    'severity': disease_info.get('severity', 'unknown'),
                    'description': disease_info.get('description', 'No description available')
                })
        
        predictions.sort(key=lambda x: x['confidence'], reverse=True)
        predictions = predictions[:top_k]
        
        result = {
            'success': True,
            'input_symptoms': validation['valid'],
            'invalid_symptoms': validation['invalid'],
            'feature_vector': feature_vector.tolist(),
            'predictions': predictions,
            'total_predictions': len(predictions)
        }
        
        return result


# Example usage and testing
if __name__ == "__main__":
    print("=" * 70)
    print("Disease Prediction Engine - Test")
    print("=" * 70)
    
    # Initialize engine
    engine = DiseasePredictionEngine(
        symptoms_json_path='../data/symptoms.json',
        diseases_json_path='../data/diseases.json',
        model_path='../models/logistic_regression.pkl',  # or naive_bayes.pkl
        metadata_path='../models/metadata.json',
        fuzzy_threshold=75
    )
    
    # Test cases
    test_cases = [
        "I have hot body and headch",
        "feeling tired, coughing, and sore throat",
        "stomach pain and loose stools",
        "cant breathe properly with chest pain",
        "runny nose, sneezing, and sore throat",
        "severe headache with nausea and dizziness",
        "body ache, chills, fever, and cough"
    ]
    
    print("\n" + "=" * 70)
    print("Free Text Predictions")
    print("=" * 70)
    
    for i, text in enumerate(test_cases, 1):
        print(f"\n{'─'*70}")
        print(f"Test {i}: '{text}'")
        print(f"{'─'*70}")
        
        result = engine.predict_from_text(text, top_k=3, min_confidence=0.05)
        
        if result['success']:
            print("\nMapped Symptoms:")
            for sym in result['mapped_symptoms']:
                print(f"  - {sym['symptom']} (match: {sym['match_score']}%)")
            
            print(f"\nTop Predictions:")
            for j, pred in enumerate(result['predictions'], 1):
                print(f"  {j}. {pred['disease']}")
                print(f"     Confidence: {pred['confidence']:.2%}")
                print(f"     Severity: {pred['severity']}")
                print(f"     Description: {pred['description']}")
        else:
            print(f"ERROR: {result['error']}")
    
    # Test with symptom list
    print("\n" + "=" * 70)
    print("Canonical Symptom List Predictions")
    print("=" * 70)
    
    symptom_lists = [
        ['fever', 'cough', 'headache', 'body_ache'],
        ['nausea', 'vomiting', 'diarrhea', 'abdominal_pain'],
        ['runny_nose', 'sneezing', 'sore_throat']
    ]
    
    for i, symptoms in enumerate(symptom_lists, 1):
        print(f"\n{'─'*70}")
        print(f"Test {i}: {symptoms}")
        print(f"{'─'*70}")
        
        result = engine.predict_from_symptoms(symptoms, top_k=3)
        
        if result['success']:
            print(f"\nTop Predictions:")
            for j, pred in enumerate(result['predictions'], 1):
                print(f"  {j}. {pred['disease']} ({pred['confidence']:.2%})")
    
    print("\n" + "=" * 70)
    print("Tests Complete!")
    print("=" * 70)
