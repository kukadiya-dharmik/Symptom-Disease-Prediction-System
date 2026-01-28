"""
Symptom Mapper: Free-text to canonical symptom mapping with typo tolerance
"""

import json
import re
from typing import List, Dict, Set, Tuple
from fuzzywuzzy import fuzz, process


class SymptomMapper:
    """
    Maps free-text symptoms to canonical symptom names using:
    - Synonym dictionary
    - Fuzzy string matching for typo tolerance
    - Text preprocessing and normalization
    """
    
    def __init__(self, symptoms_json_path: str, fuzzy_threshold: int = 80):
        """
        Initialize the symptom mapper.
        
        Args:
            symptoms_json_path: Path to symptoms.json file
            fuzzy_threshold: Minimum fuzzy match score (0-100) for typo tolerance
        """
        self.fuzzy_threshold = fuzzy_threshold
        self.symptoms_data = self._load_symptoms(symptoms_json_path)
        self.canonical_symptoms = self._build_canonical_list()
        self.synonym_map = self._build_synonym_map()
        self.all_searchable_terms = self._build_searchable_terms()
        
    def _load_symptoms(self, path: str) -> List[Dict]:
        """Load symptoms from JSON file."""
        with open(path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        return data['symptoms']
    
    def _build_canonical_list(self) -> List[str]:
        """Build list of canonical symptom names."""
        return [s['canonical_name'] for s in self.symptoms_data]
    
    def _build_synonym_map(self) -> Dict[str, str]:
        """
        Build mapping from synonyms to canonical names.
        
        Returns:
            Dict mapping synonym/canonical -> canonical_name
        """
        synonym_map = {}
        
        for symptom in self.symptoms_data:
            canonical = symptom['canonical_name']
            
            # Map canonical name to itself
            synonym_map[canonical.lower()] = canonical
            
            # Map all synonyms to canonical name
            for syn in symptom['synonyms']:
                synonym_map[syn.lower()] = canonical
                
        return synonym_map
    
    def _build_searchable_terms(self) -> List[str]:
        """Build list of all searchable terms (canonical + synonyms)."""
        terms = []
        for symptom in self.symptoms_data:
            terms.append(symptom['canonical_name'])
            terms.extend(symptom['synonyms'])
        return terms
    
    def _preprocess_text(self, text: str) -> str:
        """
        Preprocess free text input.
        
        Args:
            text: Raw user input
            
        Returns:
            Cleaned text
        """
        # Convert to lowercase
        text = text.lower()
        
        # Remove extra whitespace
        text = re.sub(r'\s+', ' ', text)
        
        # Remove common filler words
        filler_words = ['i', 'have', 'am', 'feeling', 'feel', 'experiencing', 
                       'my', 'a', 'an', 'the', 'and', 'with']
        words = text.split()
        words = [w for w in words if w not in filler_words]
        text = ' '.join(words)
        
        return text.strip()
    
    def _extract_ngrams(self, text: str, max_n: int = 4) -> List[str]:
        """
        Extract n-grams from text for phrase matching.
        
        Args:
            text: Input text
            max_n: Maximum n-gram size
            
        Returns:
            List of n-grams
        """
        words = text.split()
        ngrams = []
        
        # Generate n-grams from 1 to max_n
        for n in range(1, min(max_n + 1, len(words) + 1)):
            for i in range(len(words) - n + 1):
                ngram = ' '.join(words[i:i+n])
                ngrams.append(ngram)
        
        return ngrams
    
    def _fuzzy_match(self, term: str, threshold: int = None) -> Tuple[str, int]:
        """
        Find best fuzzy match for a term.
        
        Args:
            term: Term to match
            threshold: Minimum match score (uses self.fuzzy_threshold if None)
            
        Returns:
            Tuple of (best_match, score)
        """
        if threshold is None:
            threshold = self.fuzzy_threshold
            
        # Try exact match first
        if term.lower() in self.synonym_map:
            return (self.synonym_map[term.lower()], 100)
        
        # Fuzzy match against all searchable terms
        result = process.extractOne(
            term, 
            self.all_searchable_terms,
            scorer=fuzz.token_set_ratio
        )
        
        if result and result[1] >= threshold:
            matched_term = result[0]
            score = result[1]
            
            # Convert matched term to canonical
            canonical = self.synonym_map.get(matched_term.lower())
            if canonical:
                return (canonical, score)
        
        return (None, 0)
    
    def map_text_to_symptoms(self, text: str, return_scores: bool = False) -> List:
        """
        Map free text to canonical symptoms.
        
        Args:
            text: User input like "I have hot body and headch"
            return_scores: If True, return tuples of (symptom, score)
            
        Returns:
            List of canonical symptom names (or tuples if return_scores=True)
        """
        # Preprocess text
        cleaned_text = self._preprocess_text(text)
        
        if not cleaned_text:
            return []
        
        # Extract n-grams for phrase matching
        ngrams = self._extract_ngrams(cleaned_text, max_n=4)
        
        # Track matched symptoms and their scores
        matched_symptoms = {}
        
        # Try to match each n-gram (longer phrases first)
        used_words = set()
        
        for ngram in sorted(ngrams, key=lambda x: len(x.split()), reverse=True):
            # Skip if any word in this n-gram was already matched
            ngram_words = set(ngram.split())
            if ngram_words & used_words:
                continue
            
            # Try fuzzy matching
            canonical, score = self._fuzzy_match(ngram)
            
            if canonical:
                # Update score if this is a better match for this symptom
                if canonical not in matched_symptoms or score > matched_symptoms[canonical]:
                    matched_symptoms[canonical] = score
                
                # Mark words as used
                used_words.update(ngram_words)
        
        if return_scores:
            return [(symptom, score) for symptom, score in matched_symptoms.items()]
        else:
            return list(matched_symptoms.keys())
    
    def get_symptom_id(self, canonical_name: str) -> int:
        """Get symptom ID from canonical name."""
        for symptom in self.symptoms_data:
            if symptom['canonical_name'] == canonical_name:
                return symptom['id']
        return -1
    
    def get_total_symptoms(self) -> int:
        """Get total number of symptoms."""
        return len(self.symptoms_data)
    
    def validate_symptoms(self, symptom_list: List[str]) -> Dict:
        """
        Validate a list of symptom names.
        
        Args:
            symptom_list: List of symptom names to validate
            
        Returns:
            Dict with 'valid' and 'invalid' lists
        """
        valid = []
        invalid = []
        
        for symptom in symptom_list:
            if symptom in self.canonical_symptoms:
                valid.append(symptom)
            else:
                invalid.append(symptom)
        
        return {'valid': valid, 'invalid': invalid}


# Example usage
if __name__ == "__main__":
    # Initialize mapper
    mapper = SymptomMapper('../data/symptoms.json', fuzzy_threshold=75)
    
    # Test cases
    test_inputs = [
        "I have hot body and headch",
        "feeling tired and coughing a lot",
        "stomach pain and loose stools",
        "cant breathe properly and chest tightness",
        "headake, fevr, and sore throut",  # Multiple typos
        "body ache with chils and sweating"
    ]
    
    print("=" * 70)
    print("Symptom Mapper Test Results")
    print("=" * 70)
    
    for text in test_inputs:
        print(f"\nInput: '{text}'")
        
        # Map with scores
        results = mapper.map_text_to_symptoms(text, return_scores=True)
        
        if results:
            print("Matched Symptoms:")
            for symptom, score in sorted(results, key=lambda x: x[1], reverse=True):
                print(f"  - {symptom} (confidence: {score}%)")
        else:
            print("No symptoms matched")
    
    print("\n" + "=" * 70)
