"""
Google Places API Service for finding nearby doctors
"""

import googlemaps
import logging
from typing import List, Dict, Optional
from app.core.config import settings

logger = logging.getLogger(__name__)


class GooglePlacesService:
    """Service for Google Places API to find doctors"""
    
    def __init__(self):
        self.client = None
        self.is_initialized = False
        
    def initialize(self):
        """Initialize Google Places API client"""
        try:
            if not settings.GOOGLE_PLACES_API_KEY:
                logger.warning("Google Places API key not found in environment variables")
                return False
                
            self.client = googlemaps.Client(key=settings.GOOGLE_PLACES_API_KEY)
            self.is_initialized = True
            logger.info("Google Places API initialized successfully")
            return True
        except Exception as e:
            logger.error(f"Failed to initialize Google Places API: {e}")
            self.is_initialized = False
            return False
    
    def find_doctors(
        self, 
        location: str, 
        specializations: List[str], 
        radius: int = 5000
    ) -> List[Dict]:
        """
        Find doctors near a location
        
        Args:
            location: Address or coordinates (e.g., "Mumbai, India" or "lat,lng")
            specializations: List of doctor specializations
            radius: Search radius in meters (default 5km)
            
        Returns:
            List of doctor/hospital information
        """
        if not self.is_initialized:
            if not self.initialize():
                return []
        
        try:
            # Geocode the location first
            geocode_result = self.client.geocode(location)
            if not geocode_result:
                logger.error(f"Could not geocode location: {location}")
                return []
            
            lat = geocode_result[0]['geometry']['location']['lat']
            lng = geocode_result[0]['geometry']['location']['lng']
            
            doctors = []
            
            # Search for each specialization
            for spec in specializations[:2]:  # Limit to top 2 specializations
                query = f"{spec} doctor near me"
                
                places_result = self.client.places_nearby(
                    location=(lat, lng),
                    radius=radius,
                    keyword=query,
                    type='doctor'
                )
                
                for place in places_result.get('results', [])[:3]:  # Top 3 per specialization
                    doctor_info = {
                        'name': place.get('name', 'Unknown'),
                        'address': place.get('vicinity', 'Address not available'),
                        'rating': place.get('rating', 0),
                        'total_ratings': place.get('user_ratings_total', 0),
                        'specialization': spec,
                        'location': {
                            'lat': place['geometry']['location']['lat'],
                            'lng': place['geometry']['location']['lng']
                        },
                        'place_id': place.get('place_id', ''),
                        'open_now': place.get('opening_hours', {}).get('open_now', None)
                    }
                    
                    doctors.append(doctor_info)
            
            # Sort by rating
            doctors.sort(key=lambda x: (x['rating'], x['total_ratings']), reverse=True)
            
            return doctors[:10]  # Return top 10 doctors
            
        except Exception as e:
            logger.error(f"Error finding doctors: {e}")
            return []
    
    def get_place_details(self, place_id: str) -> Optional[Dict]:
        """Get detailed information about a specific place"""
        if not self.is_initialized:
            if not self.initialize():
                return None
        
        try:
            result = self.client.place(
                place_id=place_id,
                fields=['name', 'formatted_phone_number', 'website', 'opening_hours', 'photos']
            )
            return result.get('result', {})
        except Exception as e:
            logger.error(f"Error getting place details: {e}")
            return None


# Singleton instance
google_places_service = GooglePlacesService()
