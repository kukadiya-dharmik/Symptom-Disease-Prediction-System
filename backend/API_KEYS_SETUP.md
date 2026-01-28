# 🔑 API Keys Setup Guide

## Required API Keys

To use the enhanced Gemini-powered symptom checker, you need two API keys:

### 1. **Google Gemini API Key** (Required)
Powers the AI-based symptom analysis, medicine recommendations, and dietary advice.

**How to get it:**
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "**Get API Key**"  
3. Create a new API key or use an existing one
4. Copy the API key

**Free Tier:** 60 requests per minute

### 2. **Google Places API Key** (Optional)
Enables doctor recommendations based on user location.

**How to get it:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable **Places API** and **Geocoding API**
4. Go to **APIs & Services → Credentials**
5. Click "**Create Credentials → API Key**"
6. Copy the API key
7. **(Important)** Restrict the API key to:
   - Places API
   - Geocoding API

**Free Tier:** $200 credit per month

---

## Setup Instructions

### Step 1: Install Dependencies
```bash
cd backend
pip install google-generativeai googlemaps
```

### Step 2: Create `.env` File
```bash
# Copy the example file
cp .env.example .env
```

### Step 3: Add Your API Keys

Edit `backend/.env` and replace the placeholders:

```env
# Google API Keys
GEMINI_API_KEY=AIzaSy...your_actual_gemini_key_here
GOOGLE_PLACES_API_KEY=AIzaSy...your_actual_places_key_here
```

### Step 4: Restart Backend Server
```bash
# Stop the current server (Ctrl+C)
# Then restart:
python -m uvicorn app.main:app --reload
```

---

## Testing the Integration

### Test Gemini API
```bash
curl -X POST "http://localhost:8000/api/v1/predict" \
  -H "Content-Type: application/json" \
  -d '{"text": "I have fever and headache"}'
```

### Test with Doctor Recommendations
```bash
curl -X POST "http://localhost:8000/api/v1/predict" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "I have fever and headache",
    "location": "Mumbai, India"
  }'
```

---

## Expected Response Structure

The enhanced API now returns:

```json
{
  "success": true,
  "input_text": "I have fever and headache",
  "detected_symptoms": [
    {"symptom": "fever", "confidence": 95},
    {"symptom": "headache", "confidence": 90}
  ],
  "possible_conditions": [
    {
      "condition": "Influenza",
      "confidence": 80,
      "severity": "moderate",
      "description": "Viral infection...",
      "common_in": "All age groups"
    }
  ],
  "medicines": [
    {
      "name": "Paracetamol",
      "purpose": "Fever and pain relief",
      "dosage": "500mg every 6 hours",
      "type": "OTC",
      "warnings": "Do not exceed 4g per day"
    }
  ],
  "dietary_recommendations": {
    "foods_to_eat": ["Fruits", "Vegetables", "Fluids"],
    "foods_to_avoid": ["Spicy foods", "Alcohol"],
    "hydration": "Drink 8-10 glasses of water",
    "general_tips": ["Get adequate rest"]
  },
  "doctor_recommendations": [
    {
      "name": "Dr. Smith Clinic",
      "address": "123 Main St, Mumbai",
      "specialization": "General Physician",
      "rating": 4.5,
      "total_ratings": 120
    }
  ],
  "urgency_level": "medium",
  "when_to_see_doctor": "If symptoms persist > 3 days",
  "home_care": ["Rest", "Hydration"],
  "warning_signs": ["High fever > 103°F", "Severe headache"]
}
```

---

## Troubleshooting

### "Gemini API key not found"
- Check that `.env` file exists in `backend/` folder
- Verify GEMINI_API_KEY is set correctly
- Restart the backend server

### "Google Places API not initialized"
- This is optional - app will work without it
- To enable, add GOOGLE_PLACES_API_KEY to `.env`
- Make sure Places API is enabled in Google Cloud

### "Failed to parse Gemini response"
- Gemini might return malformed JSON occasionally
- The system has fallback responses
- Check backend logs for details

---

## Cost Estimation

**Gemini API:**
- Free tier: 60 requests/minute
- Cost: Free for development

**Google Places API:**
- Free tier: $200 credit/month
- Cost: ~$0.032 per request
- Estimated: ~6,250 free requests/month

**Total Monthly Cost:** $0 (within free tiers)

---

## Security Best Practices

✅ **Never commit `.env` file to Git**
✅ **Use environment variables in production**
✅ **Restrict API keys to specific APIs**
✅ **Monitor API usage in Cloud Console**
✅ **Rotate keys periodically**

---

## Next Steps

1. ✅ Get your API keys
2. ✅ Update `.env` file
3. ✅ Restart backend server
4. ✅ Test the enhanced API
5. ✅ Update frontend to display new data

Happy coding! 🚀
