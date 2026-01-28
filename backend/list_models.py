"""
List available Gemini models
"""
import os
from google import genai

api_key = "AIzaSyD0O1HgVV6Ha5Jxde43piKga9Hufe1B01M"

try:
    client = genai.Client(api_key=api_key)
    
    print("Available models:")
    for model in client.models.list():
        print(f"  - {model.name}")
        
except Exception as e:
    print(f"Error: {e}")
    import traceback
    traceback.print_exc()
