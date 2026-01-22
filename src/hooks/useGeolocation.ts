import { useState, useEffect } from 'react';

interface LocationInfo {
  city: string;
  country: string;
  timezone: string;
  temperature: number;
  condition: string;
  icon: string;
  isLoading: boolean;
  error: string | null;
}

// Static location data based on common timezone regions
const locationData: Record<string, Omit<LocationInfo, 'isLoading' | 'error'>> = {
  'Asia/Kolkata': { city: 'Mumbai', country: 'India', timezone: 'IST', temperature: 28, condition: 'Partly Cloudy', icon: '⛅' },
  'America/New_York': { city: 'New York', country: 'USA', timezone: 'EST', temperature: 12, condition: 'Clear', icon: '☀️' },
  'America/Los_Angeles': { city: 'Los Angeles', country: 'USA', timezone: 'PST', temperature: 18, condition: 'Sunny', icon: '☀️' },
  'Europe/London': { city: 'London', country: 'UK', timezone: 'GMT', temperature: 8, condition: 'Cloudy', icon: '☁️' },
  'Europe/Paris': { city: 'Paris', country: 'France', timezone: 'CET', temperature: 10, condition: 'Overcast', icon: '🌥️' },
  'Asia/Tokyo': { city: 'Tokyo', country: 'Japan', timezone: 'JST', temperature: 15, condition: 'Clear', icon: '☀️' },
  'Asia/Dubai': { city: 'Dubai', country: 'UAE', timezone: 'GST', temperature: 32, condition: 'Sunny', icon: '☀️' },
  'Australia/Sydney': { city: 'Sydney', country: 'Australia', timezone: 'AEDT', temperature: 24, condition: 'Partly Cloudy', icon: '⛅' },
  'Asia/Singapore': { city: 'Singapore', country: 'Singapore', timezone: 'SGT', temperature: 30, condition: 'Humid', icon: '🌤️' },
  'default': { city: 'Your Location', country: '', timezone: 'Local', temperature: 20, condition: 'Clear', icon: '🌤️' },
};

export function useGeolocation(): LocationInfo {
  const [location, setLocation] = useState<LocationInfo>({
    city: 'Your Location',
    country: '',
    timezone: 'Local',
    temperature: 20,
    condition: 'Clear',
    icon: '🌤️',
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    const detectLocation = () => {
      try {
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const data = locationData[timezone] || locationData['default'];
        
        // Simulate slight delay for realistic feel
        setTimeout(() => {
          setLocation({
            ...data,
            isLoading: false,
            error: null,
          });
        }, 500);
      } catch (err) {
        setLocation(prev => ({
          ...prev,
          isLoading: false,
          error: 'Could not detect location',
        }));
      }
    };

    detectLocation();
  }, []);

  return location;
}
