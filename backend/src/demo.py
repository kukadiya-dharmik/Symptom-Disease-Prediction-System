"""
Interactive Demo: Test the disease prediction system
"""

import sys
import os
from predictor import DiseasePredictionEngine


def print_header(text):
    """Print formatted header."""
    print("\n" + "=" * 70)
    print(f"  {text}")
    print("=" * 70)


def print_subheader(text):
    """Print formatted subheader."""
    print("\n" + "─" * 70)
    print(f"  {text}")
    print("─" * 70)


def display_prediction_result(result):
    """Display prediction results in a formatted way."""
    if not result['success']:
        print(f"\n❌ ERROR: {result['error']}")
        return
    
    # Show mapped symptoms
    print("\n📋 Mapped Symptoms:")
    if result.get('mapped_symptoms'):
        for sym in result['mapped_symptoms']:
            print(f"   • {sym['symptom']:<20} (match confidence: {sym['match_score']}%)")
    elif result.get('input_symptoms'):
        for sym in result['input_symptoms']:
            print(f"   • {sym}")
    
    # Show predictions
    if result['predictions']:
        print(f"\n🏥 Top Disease Predictions:")
        for i, pred in enumerate(result['predictions'], 1):
            confidence_bar = "█" * int(pred['confidence'] * 20)
            print(f"\n   {i}. {pred['disease']}")
            print(f"      Confidence: {pred['confidence']:>6.1%}  [{confidence_bar:<20}]")
            print(f"      Severity:   {pred['severity']}")
            print(f"      Info:       {pred['description']}")
    else:
        print("\n⚠️  No predictions with sufficient confidence")


def run_demo():
    """Run interactive demo."""
    print_header("🩺 Disease Prediction System - Interactive Demo")
    
    print("\nInitializing prediction engine...")
    
    try:
        # Initialize engine
        engine = DiseasePredictionEngine(
            symptoms_json_path='../data/symptoms.json',
            diseases_json_path='../data/diseases.json',
            model_path='../models/logistic_regression.pkl',
            metadata_path='../models/metadata.json',
            fuzzy_threshold=75
        )
        
        print("✓ Engine initialized successfully!")
        
    except FileNotFoundError as e:
        print(f"\n❌ ERROR: {e}")
        print("\n💡 Make sure to run 'python train_model.py' first to train the models!")
        return
    
    # Pre-defined test cases
    test_cases = [
        "I have hot body and headch",
        "feeling tired, coughing, and sore throat",
        "stomach pain with loose stools and nausea",
        "cant breathe properly with chest pain and cough",
        "runny nose, sneezing, and sore throat",
        "severe headache with nausea and dizziness",
        "body ache, chills, fever, and cough"
    ]
    
    # Run automated tests
    print_header("📝 Automated Test Cases")
    
    for i, text in enumerate(test_cases, 1):
        print_subheader(f"Test {i}: \"{text}\"")
        result = engine.predict_from_text(text, top_k=3, min_confidence=0.05)
        display_prediction_result(result)
    
    # Interactive mode
    print_header("💬 Interactive Mode")
    print("\nEnter your symptoms in natural language.")
    print("Examples:")
    print("  - 'I have fever and headache'")
    print("  - 'stomach pain with diarrhea'")
    print("  - 'cant sleep, feeling anxious and tired'")
    print("\nType 'quit' or 'exit' to stop.\n")
    
    while True:
        try:
            user_input = input("🔹 Your symptoms: ").strip()
            
            if user_input.lower() in ['quit', 'exit', 'q']:
                print("\n👋 Thanks for using the Disease Prediction System!")
                break
            
            if not user_input:
                print("⚠️  Please enter some symptoms.")
                continue
            
            result = engine.predict_from_text(user_input, top_k=5, min_confidence=0.01)
            display_prediction_result(result)
            print()
            
        except KeyboardInterrupt:
            print("\n\n👋 Thanks for using the Disease Prediction System!")
            break
        except Exception as e:
            print(f"\n❌ ERROR: {e}")
    
    print_header("Demo Complete")


def run_quick_test():
    """Run a quick test without interactive mode."""
    print_header("🩺 Disease Prediction System - Quick Test")
    
    try:
        engine = DiseasePredictionEngine(
            symptoms_json_path='../data/symptoms.json',
            diseases_json_path='../data/diseases.json',
            model_path='../models/logistic_regression.pkl',
            metadata_path='../models/metadata.json'
        )
        
        test_text = "I have hot body and headch"
        print(f"\n📝 Test Input: \"{test_text}\"")
        
        result = engine.predict_from_text(test_text, top_k=3)
        display_prediction_result(result)
        
        print_header("✓ System Working Correctly")
        
    except Exception as e:
        print(f"\n❌ ERROR: {e}")
        print("\n💡 Make sure to run 'python train_model.py' first!")


if __name__ == "__main__":
    # Check command line arguments
    if len(sys.argv) > 1 and sys.argv[1] == '--quick':
        run_quick_test()
    else:
        run_demo()
