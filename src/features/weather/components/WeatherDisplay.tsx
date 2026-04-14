import React, { useState, useEffect } from 'react';
import { useWeather } from '../hooks/useWeather';
import { Location } from '../../../types/weather.types';
import Loader from '../../../components/common/Loader';
import ErrorMessage from '../../../components/common/ErrorMessage';
import { useDebounce } from '../../../hooks/useDebounce';
import './WeatherDisplay.css';

const predefinedLocations: Location[] = [
  { name: 'New Delhi', latitude: 28.61, longitude: 77.23 },
  { name: 'Mumbai', latitude: 19.08, longitude: 72.88 },
  { name: 'Bangalore', latitude: 12.97, longitude: 77.59 },
  { name: 'London', latitude: 51.51, longitude: -0.13 },
  { name: 'New York', latitude: 40.71, longitude: -74.01 },
  { name: 'Tokyo', latitude: 35.68, longitude: 139.76 },
  { name: 'Paris', latitude: 48.85, longitude: 2.35 },
  { name: 'Sydney', latitude: -33.87, longitude: 151.21 },
];

interface GeocodingResult {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
}

const WeatherDisplay: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState<Location>(predefinedLocations[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<GeocodingResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [gettingLocation, setGettingLocation] = useState(false);

  const debouncedSearch = useDebounce(searchQuery, 500);

  const { data: weather, isLoading, error, refetch, dataUpdatedAt } = useWeather(
    selectedLocation.latitude,
    selectedLocation.longitude
  );

  // Search for locations using Open-Meteo Geocoding API
  useEffect(() => {
    const searchLocation = async () => {
      if (!debouncedSearch || debouncedSearch.length < 2) {
        setSearchResults([]);
        return;
      }

      setIsSearching(true);
      setSearchError('');

      try {
        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            debouncedSearch
          )}&count=5&language=en&format=json`
        );
        const data = await response.json();

        if (data.results) {
          setSearchResults(data.results);
        } else {
          setSearchResults([]);
          setSearchError('No locations found');
        }
      } catch (err) {
        setSearchError('Failed to search locations');
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    };

    searchLocation();
  }, [debouncedSearch]);

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }

    setGettingLocation(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        // Try to get the city name using reverse geocoding with BigDataCloud API
        try {
          const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
          );
          const data = await response.json();
          
          // Try to get the best available location name
          const locationName = 
            data.city || 
            data.locality || 
            data.principalSubdivision || 
            data.countryName || 
            'Current Location';
          
          setSelectedLocation({
            name: locationName,
            latitude,
            longitude,
          });
        } catch (err) {
          console.error('Reverse geocoding failed:', err);
          // If reverse geocoding fails, just use coordinates with formatted display
          setSelectedLocation({
            name: `Location (${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°)`,
            latitude,
            longitude,
          });
        } finally {
          setGettingLocation(false);
        }
      },
      (error) => {
        console.error('Error getting location:', error);
        alert('Unable to get your location. Please check your browser permissions.');
        setGettingLocation(false);
      }
    );
  };

  const selectSearchResult = (result: GeocodingResult) => {
    setSelectedLocation({
      name: result.name,
      latitude: result.latitude,
      longitude: result.longitude,
    });
    setSearchQuery('');
    setSearchResults([]);
  };

  const getWeatherIcon = (code: number): string => {
    if (code === 0) return '☀️'; // Clear sky
    if (code <= 3) return '⛅'; // Partly cloudy
    if (code <= 48) return '🌫️'; // Fog
    if (code <= 67) return '🌧️'; // Rain
    if (code <= 77) return '🌨️'; // Snow
    if (code <= 82) return '🌦️'; // Rain showers
    if (code <= 86) return '❄️'; // Snow showers
    if (code <= 99) return '⛈️'; // Thunderstorm
    return '🌤️';
  };

  const getWeatherDescription = (code: number): string => {
    if (code === 0) return 'Clear sky';
    if (code === 1) return 'Mainly clear';
    if (code === 2) return 'Partly cloudy';
    if (code === 3) return 'Overcast';
    if (code <= 48) return 'Foggy';
    if (code <= 67) return 'Rainy';
    if (code <= 77) return 'Snowy';
    if (code <= 82) return 'Rain showers';
    if (code <= 86) return 'Snow showers';
    if (code <= 99) return 'Thunderstorm';
    return 'Unknown';
  };

  const lastUpdated = new Date(dataUpdatedAt).toLocaleTimeString();

  return (
    <div className="weather-module">
      <div className="module-header">
        <div>
          <h1 className="module-title">🌤️ Weather Information</h1>
          <p className="module-subtitle">Real-time weather data from around the world</p>
        </div>
        <div className="header-actions">
          <span className="last-updated">Last updated: {lastUpdated}</span>
          <button className="refresh-button" onClick={() => refetch()}>
            🔄 Refresh
          </button>
        </div>
      </div>

      <div className="location-controls">
        <div className="search-section">
          <div className="search-bar-weather">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search any city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            {searchQuery && (
              <button className="clear-button" onClick={() => setSearchQuery('')}>
                ✕
              </button>
            )}
          </div>
          
          {searchResults.length > 0 && (
            <div className="search-results">
              {searchResults.map((result, index) => (
                <div
                  key={index}
                  className="search-result-item"
                  onClick={() => selectSearchResult(result)}
                >
                  <span className="result-name">{result.name}</span>
                  <span className="result-country">{result.country}</span>
                </div>
              ))}
            </div>
          )}
          
          {isSearching && <div className="search-loading">Searching...</div>}
          {searchError && <div className="search-error">{searchError}</div>}
        </div>

        <button
          className="current-location-button"
          onClick={getCurrentLocation}
          disabled={gettingLocation}
        >
          {gettingLocation ? '⏳ Getting Location...' : '📍 Use Current Location'}
        </button>
      </div>

      <div className="location-selector">
        <label className="selector-label">Quick Select:</label>
        <div className="location-buttons">
          {predefinedLocations.map((location) => (
            <button
              key={location.name}
              className={`location-button ${
                selectedLocation.name === location.name ? 'active' : ''
              }`}
              onClick={() => setSelectedLocation(location)}
            >
              {location.name}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message="Failed to load weather data" retry={() => refetch()} />
      ) : weather ? (
        <div className="weather-content">
          <div className="weather-card-large">
            <div className="weather-main">
              <div className="weather-icon-large">
                {getWeatherIcon(weather.current_weather.weathercode)}
              </div>
              <div className="weather-info-main">
                <h2 className="location-name">{selectedLocation.name}</h2>
                <div className="temperature-display">
                  {weather.current_weather.temperature}°C
                </div>
                <div className="weather-description">
                  {getWeatherDescription(weather.current_weather.weathercode)}
                </div>
              </div>
            </div>

            <div className="weather-details-grid">
              <div className="weather-detail-card">
                <div className="detail-icon">💨</div>
                <div className="detail-content">
                  <div className="detail-label">Wind Speed</div>
                  <div className="detail-value">
                    {weather.current_weather.windspeed} km/h
                  </div>
                </div>
              </div>

              <div className="weather-detail-card">
                <div className="detail-icon">🧭</div>
                <div className="detail-content">
                  <div className="detail-label">Wind Direction</div>
                  <div className="detail-value">
                    {weather.current_weather.winddirection}°
                  </div>
                </div>
              </div>

              <div className="weather-detail-card">
                <div className="detail-icon">🕐</div>
                <div className="detail-content">
                  <div className="detail-label">Local Time</div>
                  <div className="detail-value">
                    {new Date(weather.current_weather.time).toLocaleTimeString()}
                  </div>
                </div>
              </div>

              <div className="weather-detail-card">
                <div className="detail-icon">📍</div>
                <div className="detail-content">
                  <div className="detail-label">Coordinates</div>
                  <div className="detail-value coordinates">
                    {weather.latitude.toFixed(2)}°N, {weather.longitude.toFixed(2)}°E
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default WeatherDisplay;
