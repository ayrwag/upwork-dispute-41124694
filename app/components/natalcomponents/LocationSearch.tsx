// app/components/LocationSearch.tsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import axios from 'axios';
import debounce from 'lodash/debounce';
import styles from '../../natalchart/Page.module.css';

interface Location {
  display_name: string;
  lat: string;
  lon: string;
}

interface LocationSearchProps {
  onLocationSelect: (location: { 
    displayName: string;
    latitude: number;
    longitude: number;
    locationText: string;
  }) => void;
  placeholder?: string;
}

interface KeyboardNavigationState {
  highlightedIndex: number;
}

const LocationSearch: React.FC<LocationSearchProps> = ({ 
  onLocationSelect,
  placeholder = "Enter city name..."
}) => {
  const [locationSearch, setLocationSearch] = useState('');
  const [locationResults, setLocationResults] = useState<Location[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [keyboardNav, setKeyboardNav] = useState<KeyboardNavigationState>({
    highlightedIndex: -1
  });

  // Keyboard navigation handler
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (locationResults.length === 0) return;
  
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setKeyboardNav(prev => ({
          highlightedIndex: Math.min(prev.highlightedIndex + 1, locationResults.length - 1)
        }));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setKeyboardNav(prev => ({
          highlightedIndex: Math.max(prev.highlightedIndex - 1, -1)
        }));
        break;
      case 'Enter':
        e.preventDefault();
        if (keyboardNav.highlightedIndex >= 0) {
          handleLocationSelect(locationResults[keyboardNav.highlightedIndex]);
        }
        break;
      case 'Escape':
        e.preventDefault();
        setLocationResults([]);
        setKeyboardNav({ highlightedIndex: -1 });
        break;
    }
  };
  
  // Location search function
  const searchLocations = useCallback(async (query: string) => {
    if (!query.trim() || query.length < 3) {
      setLocationResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/search`, {
          params: {
            q: query,
            format: 'json',
            addressdetails: 1,
            limit: 10
          }
        }
      );
      setLocationResults(response.data);
    } catch (error) {
      console.error('Error searching locations:', error);
      setLocationResults([]);
    } finally {
      setIsSearching(false);
    }
  }, []);

  const debouncedSearch = useMemo(
    () => debounce(searchLocations, 300),
    [searchLocations]
  );

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  const handleLocationSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocationSearch(value);
    setKeyboardNav({ highlightedIndex: -1 });
    if (value.length >= 3) {
      debouncedSearch(value);
    } else {
      setLocationResults([]);
    }
  };

  const handleLocationSelect = (location: Location) => {
    const locationData = {
      displayName: location.display_name,
      latitude: parseFloat(location.lat),
      longitude: parseFloat(location.lon),
      locationText: location.display_name
    };
    
    onLocationSelect(locationData);
    setSelectedLocation(location.display_name);
    setLocationResults([]);
    setLocationSearch('');
    setKeyboardNav({ highlightedIndex: -1 });
  };

  return (
    <div className={styles.formGroup}>
      <div className={styles.locationInputWrapper}>
        <input
          type="text"
          value={locationSearch}
          onChange={handleLocationSearchChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={styles.locationInput}
          autoComplete="off"
        />
        {locationResults.length > 0 && (
          <div className={styles.searchTips}>
            Use ↑↓ keys to navigate, Enter to select
          </div>
        )}
      </div>
      
      {locationSearch.length > 0 && locationSearch.length < 3 && (
        <div className={styles.searchHint}>
          Please enter at least 3 characters
        </div>
      )}
      
      {selectedLocation && (
        <div className={styles.selectedLocation}>
          <div className={styles.selectedLocationLabel}>Selected Location:</div>
          <div className={styles.selectedLocationValue}>{selectedLocation}</div>
        </div>
      )}
      
      {isSearching && locationSearch.length >= 3 && (
        <div className={styles.searchingIndicator}>
          Searching...
        </div>
      )}
      
      {locationResults.length > 0 && (
        <div 
          className={styles.locationResults}
          onMouseDown={(e) => e.preventDefault()}
          role="listbox"
        >
          {locationResults.map((location, index) => (
            <div
              key={index}
              className={`${styles.locationResult} ${
                index === keyboardNav.highlightedIndex ? styles.highlighted : ''
              }`}
              onClick={() => handleLocationSelect(location)}
              role="option"
              aria-selected={index === keyboardNav.highlightedIndex}
            >
              {location.display_name}
              {index === keyboardNav.highlightedIndex && (
                <span className={styles.selectHint}>Press Enter to select</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LocationSearch;
