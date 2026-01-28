"""
Feature Engineering: Convert symptoms to binary feature vectors
"""

import numpy as np
from typing import List, Dict
from symptom_mapper import SymptomMapper


class FeatureEncoder:
    """
    Converts symptom lists to binary feature vectors for ML models.
    Each symptom becomes a binary feature (1 = present, 0 = absent).
    """
    
    def __init__(self, symptom_mapper: SymptomMapper):
        """
        Initialize feature encoder.
        
        Args:
            symptom_mapper: Initialized SymptomMapper instance
        """
        self.mapper = symptom_mapper
        self.num_features = symptom_mapper.get_total_symptoms()
        self.symptom_to_index = self._build_symptom_index()
        
    def _build_symptom_index(self) -> Dict[str, int]:
        """
        Build mapping from canonical symptom name to feature index.
        
        Returns:
            Dict mapping symptom_name -> index
        """
        symptom_index = {}
        for symptom in self.mapper.symptoms_data:
            symptom_index[symptom['canonical_name']] = symptom['id']
        return symptom_index
    
    def encode_symptoms(self, symptom_list: List[str]) -> np.ndarray:
        """
        Encode a list of canonical symptoms to binary vector.
        
        Args:
            symptom_list: List of canonical symptom names
            
        Returns:
            Binary numpy array of shape (num_features,)
        """
        # Initialize zero vector
        feature_vector = np.zeros(self.num_features, dtype=int)
        
        # Set indices to 1 for present symptoms
        for symptom in symptom_list:
            if symptom in self.symptom_to_index:
                idx = self.symptom_to_index[symptom]
                feature_vector[idx] = 1
        
        return feature_vector
    
    def encode_text(self, text: str) -> np.ndarray:
        """
        Encode free text directly to binary vector.
        
        Args:
            text: Free text input (e.g., "I have fever and cough")
            
        Returns:
            Binary numpy array of shape (num_features,)
        """
        # Map text to canonical symptoms
        symptoms = self.mapper.map_text_to_symptoms(text)
        
        # Encode to binary vector
        return self.encode_symptoms(symptoms)
    
    def decode_vector(self, feature_vector: np.ndarray) -> List[str]:
        """
        Decode binary feature vector back to symptom names.
        
        Args:
            feature_vector: Binary numpy array
            
        Returns:
            List of canonical symptom names
        """
        symptoms = []
        
        # Find indices where value is 1
        active_indices = np.where(feature_vector == 1)[0]
        
        # Map indices back to symptom names
        index_to_symptom = {idx: name for name, idx in self.symptom_to_index.items()}
        
        for idx in active_indices:
            if idx in index_to_symptom:
                symptoms.append(index_to_symptom[idx])
        
        return symptoms
    
    def encode_batch(self, symptom_lists: List[List[str]]) -> np.ndarray:
        """
        Encode multiple symptom lists at once.
        
        Args:
            symptom_lists: List of symptom lists
            
        Returns:
            Binary numpy array of shape (num_samples, num_features)
        """
        batch_vectors = []
        
        for symptom_list in symptom_lists:
            vector = self.encode_symptoms(symptom_list)
            batch_vectors.append(vector)
        
        return np.array(batch_vectors)


# Example usage
if __name__ == "__main__":
    # Initialize components
    mapper = SymptomMapper('../data/symptoms.json')
    encoder = FeatureEncoder(mapper)
    
    print("=" * 70)
    print("Feature Encoder Test")
    print("=" * 70)
    
    # Test 1: Encode symptom list
    print("\nTest 1: Encoding symptom list")
    symptoms = ['fever', 'headache', 'cough']
    vector = encoder.encode_symptoms(symptoms)
    print(f"Symptoms: {symptoms}")
    print(f"Vector shape: {vector.shape}")
    print(f"Vector: {vector}")
    print(f"Active features: {np.sum(vector)}")
    
    # Test 2: Encode free text
    print("\nTest 2: Encoding free text")
    text = "I have hot body and headch"
    vector = encoder.encode_text(text)
    decoded = encoder.decode_vector(vector)
    print(f"Text: '{text}'")
    print(f"Vector: {vector}")
    print(f"Decoded symptoms: {decoded}")
    
    # Test 3: Batch encoding
    print("\nTest 3: Batch encoding")
    batch = [
        ['fever', 'cough'],
        ['headache', 'nausea'],
        ['fatigue', 'body_ache', 'chills']
    ]
    batch_vectors = encoder.encode_batch(batch)
    print(f"Batch size: {len(batch)}")
    print(f"Batch shape: {batch_vectors.shape}")
    print(f"Batch vectors:")
    print(batch_vectors)
    
    print("\n" + "=" * 70)
