// useWeather.ts
import { useState, useEffect, useCallback, useRef } from "react";

// Type definitions
interface WeatherLocation {
  name: string;
  region: string;
  country: string;
  localTime: string;
  lat: number;
  lon: number;
}

interface CurrentWeather {
  tempC: number;
  tempF: number;
  condition: string;
  conditionIcon: string;
  feelsLikeC: number;
  feelsLikeF: number;
  humidity: number;
  windMph: number;
  windKph: number;
  windDirection: string;
  pressureMb: number;
  precipitation: number;
  uv: number;
  isDay: boolean;
}

interface WeatherData {
  location: WeatherLocation;
  current: CurrentWeather;
  timestamp: number; // When the data was fetched
}

interface CacheKey {
  apiKey: string;
  query: string;
}

interface CacheEntry {
  data: WeatherData;
  timestamp: number;
}

interface WeatherHookReturn {
  weather: WeatherData | null;
  loading: boolean;
  error: string | null;
  geoLocationError: string | null;
  updateLocation: (newLocation: string) => void;
  getCurrentLocation: () => void;
  refreshWeather: () => void;
  currentLocation: string;
}

// Cache configuration
const CACHE_EXPIRY_MS = 30 * 60 * 1000; // 30 minutes
const CACHE_KEY = "weather_cache";

/**
 * Custom hook for fetching weather data from WeatherAPI.com with caching
 * @param apiKey - Your WeatherAPI.com API key
 * @param defaultLocation - Initial location to fetch weather for
 * @param useGeolocation - Whether to try using geolocation on mount
 * @param cacheEnabled - Whether to use caching (default: true)
 * @returns Weather data and control functions
 */
export function useWeather(
  apiKey: string = "559a6014664545ee8e4182126252604",
  defaultLocation: string = "New York",
  useGeolocation: boolean = true,
  cacheEnabled: boolean = true,
): WeatherHookReturn {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [location, setLocation] = useState<string>(defaultLocation);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [geoLocationError, setGeoLocationError] = useState<string | null>(null);

  // Use ref to store current location query (for geolocation coordinates)
  const currentQueryRef = useRef<string>(location);

  // Helper to get cache key
  const getCacheKey = (apiKey: string, query: string): string => {
    return `${CACHE_KEY}_${apiKey}_${query}`;
  };

  // Get data from cache
  const getFromCache = useCallback(
    (apiKey: string, query: string): WeatherData | null => {
      if (!cacheEnabled) return null;

      try {
        const cacheKey = getCacheKey(apiKey, query);
        const cachedItem = localStorage.getItem(cacheKey);

        if (!cachedItem) return null;

        const { data, timestamp } = JSON.parse(cachedItem) as CacheEntry;
        const now = Date.now();

        // Check if cache is still valid
        if (now - timestamp < CACHE_EXPIRY_MS) {
          return data;
        }

        // Cache expired, remove it
        localStorage.removeItem(cacheKey);
        return null;
      } catch (error) {
        console.error("Error reading from cache:", error);
        return null;
      }
    },
    [cacheEnabled],
  );

  // Save data to cache
  const saveToCache = useCallback(
    (apiKey: string, query: string, data: WeatherData): void => {
      if (!cacheEnabled) return;

      try {
        const cacheKey = getCacheKey(apiKey, query);
        const cacheEntry: CacheEntry = {
          data,
          timestamp: Date.now(),
        };

        localStorage.setItem(cacheKey, JSON.stringify(cacheEntry));
      } catch (error) {
        console.error("Error saving to cache:", error);
      }
    },
    [cacheEnabled],
  );

  // Function to fetch weather data
  const fetchWeather = useCallback(
    async (query: string, ignoreCache: boolean = false): Promise<void> => {
      if (!apiKey) {
        setError("API key is required");
        setLoading(false);
        return;
      }

      // Update the current query reference
      currentQueryRef.current = query;

      // Try to get from cache first
      if (!ignoreCache) {
        const cachedData = getFromCache(apiKey, query);
        if (cachedData) {
          setWeather(cachedData);
          setLoading(false);
          setError(null);
          return;
        }
      }

      try {
        setLoading(true);
        const response = await fetch(
          `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${query}&aqi=no`,
        );

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(
            errorData.error?.message || "Failed to fetch weather data",
          );
        }

        const data = await response.json();

        // Transform the data into a simpler format
        const weatherData: WeatherData = {
          location: {
            name: data.location.name,
            region: data.location.region,
            country: data.location.country,
            localTime: data.location.localtime,
            lat: data.location.lat,
            lon: data.location.lon,
          },
          current: {
            tempC: data.current.temp_c,
            tempF: data.current.temp_f,
            condition: data.current.condition.text,
            conditionIcon: data.current.condition.icon,
            feelsLikeC: data.current.feelslike_c,
            feelsLikeF: data.current.feelslike_f,
            humidity: data.current.humidity,
            windMph: data.current.wind_mph,
            windKph: data.current.wind_kph,
            windDirection: data.current.wind_dir,
            pressureMb: data.current.pressure_mb,
            precipitation: data.current.precip_mm,
            uv: data.current.uv,
            isDay: data.current.is_day === 1,
          },
          timestamp: Date.now(),
        };

        // Only save to cache if this is still the current query
        if (currentQueryRef.current === query) {
          setWeather(weatherData);
          setError(null);

          // Save to cache
          saveToCache(apiKey, query, weatherData);
        }
      } catch (err) {
        if (currentQueryRef.current === query) {
          setError(
            err instanceof Error ? err.message : "Failed to fetch weather data",
          );
          console.error(err);
        }
      } finally {
        if (currentQueryRef.current === query) {
          setLoading(false);
        }
      }
    },
    [apiKey, getFromCache, saveToCache],
  );

  // Function to get and use current geolocation
  const getCurrentLocation = useCallback((): void => {
    setGeoLocationError(null);

    if (!navigator.geolocation) {
      setGeoLocationError("Geolocation is not supported by your browser");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const coordsQuery = `${latitude},${longitude}`;

        // Update location state with coordinates
        setLocation(coordsQuery);

        // Use coordinates for weather API
        fetchWeather(coordsQuery);
      },
      (error) => {
        setGeoLocationError(`Geolocation error: ${error.message}`);
        // Fall back to default location
        fetchWeather(location);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      },
    );
  }, [fetchWeather, location]);

  // Function to force refresh weather data
  const refreshWeather = useCallback((): void => {
    fetchWeather(location, true);
  }, [fetchWeather, location]);

  // Effect for initial load
  useEffect(() => {
    const initialSetup = async () => {
      // If we have a cached API key and it's different, clear cache
      const lastApiKey = localStorage.getItem("last_api_key");
      if (lastApiKey && lastApiKey !== apiKey) {
        // Clear all weather caches
        Object.keys(localStorage).forEach((key) => {
          if (key.startsWith(CACHE_KEY)) {
            localStorage.removeItem(key);
          }
        });
      }

      // Store current API key
      localStorage.setItem("last_api_key", apiKey);

      if (useGeolocation) {
        getCurrentLocation();
      } else {
        fetchWeather(location);
      }
    };

    initialSetup();
  }, [apiKey, fetchWeather, getCurrentLocation, location, useGeolocation]);

  // Effect for location changes
  useEffect(() => {
    // Don't refetch if we're in the initial loading state
    // This prevents double fetching on initial load
    if (!loading || error) {
      fetchWeather(location);
    }
  }, [error, fetchWeather, loading, location]);

  // Function to update the location
  const updateLocation = (newLocation: string): void => {
    if (newLocation.trim() !== "") {
      setLocation(newLocation.trim());
    }
  };

  // Return an easy-to-use object
  return {
    weather,
    loading,
    error,
    geoLocationError,
    updateLocation,
    getCurrentLocation,
    refreshWeather,
    currentLocation: location,
  };
}
