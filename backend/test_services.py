"""
Quick test to check if Gemini service is working
"""
import sys
from pathlib import Path

# Add backend to path
backend_path = Path(__file__).parent
sys.path.insert(0, str(backend_path))

try:
    from app.services.gemini_service import gemini_service
    from app.services.google_places_service import google_places_service
    
    print("✓ Successfully imported services")
    
    # Initialize Gemini
    print("\nInitializing Gemini service...")
    result = gemini_service.initialize()
    print(f"Gemini initialization: {'SUCCESS' if result else 'FAILED'}")
    
    # Initialize Google Places
    print("\nInitializing Google Places service...")
    result = google_places_service.initialize()
    print(f"Google Places initialization: {'SUCCESS' if result else 'WARNING - Optional service'}")
    
    # Test prediction
    if gemini_service.is_initialized:
        print("\n\nTesting Gemini prediction...")
        test_result = gemini_service.analyze_symptoms("I have a headache and fever")
        print(f"✓ Gemini working! Found {len(test_result.get('possible_conditions', []))} conditions")
        print(f"  - Detected symptoms: {len(test_result.get('detected_symptoms', []))}")
        print(f"  - Medicines: {len(test_result.get('medicines', []))}")
    else:
        print("\n✗ Gemini not initialized - check API key")
        
except Exception as e:
    print(f"\n✗ Error: {e}")
    import traceback
    traceback.print_exc()
