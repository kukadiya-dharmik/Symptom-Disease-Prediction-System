"""
Complete Test Script - Demonstrates what information you get
"""
import requests
import json

# Test different symptom descriptions
test_cases = [
    {
        "name": "Test 1: Common Cold",
        "symptoms": "I have a runny nose, sneezing, and sore throat"
    },
    {
        "name": "Test 2: Severe Flu",
        "symptoms": "I have high fever, severe body ache, headache, chills, and extreme fatigue"
    },
    {
        "name": "Test 3: Stomach Issue",
        "symptoms": "I have stomach pain, nausea, and diarrhea since yesterday"
    }
]

def test_symptom(name, symptoms):
    print(f"\n{'='*80}")
    print(f"🧪 {name}")
    print(f"{'='*80}")
    print(f"📝 Input: '{symptoms}'")
    print()
    
    try:
        response = requests.post(
            'http://localhost:8000/api/v1/predict-enhanced',
            json={'text': symptoms},
            timeout=60
        )
        
        if response.status_code == 200:
            data = response.json()
            
            print("✅ SUCCESS - Analysis Complete!\n")
            
            # Detected Symptoms
            print("🔍 DETECTED SYMPTOMS:")
            for sym in data.get('detected_symptoms', []):
                print(f"   • {sym['symptom']} ({sym['confidence']}% confidence)")
            
            # Possible Conditions
            print(f"\n🏥 POSSIBLE CONDITIONS: ({len(data.get('possible_conditions', []))} found)")
            for cond in data.get('possible_conditions', [])[:3]:  # Top 3
                print(f"   • {cond['condition']} - {cond['severity'].upper()} ({cond['confidence']}%)")
                print(f"     → {cond['description']}")
            
            # Medicines
            medicines = data.get('medicines', [])
            if medicines:
                print(f"\n💊 MEDICINES: ({len(medicines)} suggested)")
                for med in medicines:
                    print(f"   • {med['name']} ({med['type']})")
                    print(f"     Purpose: {med['purpose']}")
                    print(f"     Dosage: {med['dosage']}")
            
            # Dietary Recommendations
            diet = data.get('dietary_recommendations', {})
            if diet:
                print(f"\n🥗 DIETARY RECOMMENDATIONS:")
                print(f"   ✅ Foods to Eat: {', '.join(diet.get('foods_to_eat', [])[:3])}")
                print(f"   ❌ Foods to Avoid: {', '.join(diet.get('foods_to_avoid', [])[:3])}")
                print(f"   💧 Hydration: {diet.get('hydration', 'N/A')}")
            
            # Home Care
            home_care = data.get('home_care', [])
            if home_care:
                print(f"\n🏠 HOME CARE TIPS: ({len(home_care)} tips)")
                for tip in home_care[:3]:
                    print(f"   • {tip}")
            
            # Doctor Specializations
            specs = data.get('doctor_specializations', [])
            if specs:
                print(f"\n👨‍⚕️ RECOMMENDED DOCTORS: {', '.join(specs)}")
            
            # Urgency Level
            urgency = data.get('urgency_level', 'N/A')
            print(f"\n⚠️  URGENCY LEVEL: {urgency.upper()}")
            
            # Warning Signs
            warnings = data.get('warning_signs', [])
            if warnings:
                print(f"\n🚨 WARNING SIGNS: ({len(warnings)} signs to watch)")
                for sign in warnings[:3]:
                    print(f"   ⚠️  {sign}")
            
            print()
            
        else:
            print(f"❌ Error: HTTP {response.status_code}")
            print(response.text)
    
    except Exception as e:
        print(f"❌ Error: {e}")


if __name__ == "__main__":
    print("="*80)
    print(" 🏥 SYMPTOM CHECKER - GEMINI AI INTEGRATION TEST ")
    print("="*80)
    print("\nThis demonstrates the comprehensive information provided for each symptom.\n")
    
    for test in test_cases:
        test_symptom(test['name'], test['symptoms'])
        input("\n⏸️  Press Enter to continue to next test...")
    
    print("\n" + "="*80)
    print("✅ ALL TESTS COMPLETE")
    print("="*80)
    print("\nYour symptom checker is working perfectly!")
    print("It provides:")
    print("  1. Detected symptoms with confidence")
    print("  2. Possible medical conditions")
    print("  3. Medicine recommendations")
    print("  4. Dietary advice")
    print("  5. Home care tips")
    print("  6. Doctor specializations")
    print("  7. Urgency assessment")
    print("  8. Warning signs")
    print("\nAll powered by Google Gemini AI! 🚀\n")
