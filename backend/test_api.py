"""
Test script for FastAPI endpoints
"""

import requests
import json

BASE_URL = "http://127.0.0.1:8000"

def test_health():
    """Test health endpoint"""
    print("\n" + "="*70)
    print("Testing Health Endpoint")
    print("="*70)
    
    response = requests.get(f"{BASE_URL}/api/v1/health")
    print(f"Status Code: {response.status_code}")
    print(f"Response:\n{json.dumps(response.json(), indent=2)}")
    

def test_predict():
    """Test prediction endpoint"""
    print("\n" + "="*70)
    print("Testing Prediction Endpoint")
    print("="*70)
    
    test_cases = [
        "I have hot body and headache",
        "fever, cough, and sore throat",
        "stomach pain with nausea"
    ]
    
    for text in test_cases:
        print(f"\n{'─'*70}")
        print(f"Input: '{text}'")
        print(f"{'─'*70}")
        
        response = requests.post(
            f"{BASE_URL}/api/v1/predict",
            json={"text": text, "top_k": 3}
        )
        
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            
            print(f"\n✓ Detected Symptoms ({len(data['detected_symptoms'])}):")
            for sym in data['detected_symptoms']:
                print(f"  • {sym['symptom']} (match: {sym['match_score']}%)")
            
            print(f"\n✓ Predictions ({data['total_predictions']}):")
            for i, pred in enumerate(data['predictions'], 1):
                print(f"\n  {i}. {pred['disease']}")
                print(f"     Confidence: {pred['confidence']:.1%}")
                print(f"     Severity: {pred['severity']}")
                print(f"     Suggestion: {pred['suggestion']}")
        else:
            print(f"Error: {response.text}")


def test_symptoms():
    """Test symptoms endpoint"""
    print("\n" + "="*70)
    print("Testing Symptoms Endpoint")
    print("="*70)
    
    response = requests.get(f"{BASE_URL}/api/v1/symptoms")
    print(f"Status Code: {response.status_code}")
    
    if response.status_code == 200:
        data = response.json()
        print(f"\n✓ Total Symptoms: {data['total']}")
        print(f"\nFirst 3 symptoms:")
        for sym in data['symptoms'][:3]:
            print(f"  • {sym['canonical_name']} (ID: {sym['id']})")
            print(f"    Synonyms: {', '.join(sym['synonyms'][:3])}...")


if __name__ == "__main__":
    print("="*70)
    print("FastAPI Backend Test Suite")
    print("="*70)
    print(f"\nBase URL: {BASE_URL}")
    
    try:
        test_health()
        test_predict()
        test_symptoms()
        
        print("\n" + "="*70)
        print("✓ All Tests Complete!")
        print("="*70)
        
    except requests.exceptions.ConnectionError:
        print("\n❌ ERROR: Cannot connect to server")
        print("Make sure the server is running: python -m uvicorn app.main:app")
    except Exception as e:
        print(f"\n❌ ERROR: {e}")
