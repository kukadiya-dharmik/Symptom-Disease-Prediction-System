"""
Test script to verify Gemini API integration
"""

import sys
import os

# Add parent directory to path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.services.gemini_service import gemini_service
from app.core.config import settings

def test_gemini():
    """Test Gemini API connection"""
    
    print("=" * 60)
    print("Testing Gemini API Integration")
    print("=" * 60)
    
    # Check API key
    if not settings.GEMINI_API_KEY:
        print("❌ GEMINI_API_KEY not found in .env file")
        return False
    
    print(f"✅ API Key found: {settings.GEMINI_API_KEY[:20]}...")
    
    # Initialize service
    print("\n📡 Initializing Gemini service...")
    if not gemini_service.initialize():
        print("❌ Failed to initialize Gemini service")
        return False
    
    print("✅ Gemini service initialized successfully")
    
    # Test symptom analysis
    print("\n🔬 Testing symptom analysis...")
    test_symptoms = "I have fever and headache"
    
    try:
        result = gemini_service.analyze_symptoms(test_symptoms)
        
        print(f"\n✅ Analysis successful!")
        print(f"\nDetected Symptoms: {len(result.get('detected_symptoms', []))}")
        for sym in result.get('detected_symptoms', []):
            print(f"  - {sym.get('symptom')}: {sym.get('confidence')}%")
        
        print(f"\nPossible Conditions: {len(result.get('possible_conditions', []))}")
        for cond in result.get('possible_conditions', [])[:3]:
            print(f"  - {cond.get('condition')} ({cond.get('confidence')}%) - {cond.get('severity')}")
        
        print(f"\nMedicines: {len(result.get('medicines', []))}")
        for med in result.get('medicines', [])[:3]:
            print(f"  - {med.get('name')}: {med.get('purpose')}")
        
        diet = result.get('dietary_recommendations', {})
        print(f"\nFoods to Eat: {', '.join(diet.get('foods_to_eat', [])[:5])}")
        print(f"Foods to Avoid: {', '.join(diet.get('foods_to_avoid', [])[:5])}")
        
        print(f"\nUrgency Level: {result.get('urgency_level', 'N/A')}")
        
        print("\n" + "=" * 60)
        print("✅ ALL TESTS PASSED!")
        print("=" * 60)
        return True
        
    except Exception as e:
        print(f"\n❌ Error during analysis: {str(e)}")
        return False


if __name__ == "__main__":
    success = test_gemini()
    sys.exit(0 if success else 1)
