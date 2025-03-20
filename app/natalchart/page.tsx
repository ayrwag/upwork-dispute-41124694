// app/natalchart/page.tsx
'use client';
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { useUserStore } from '../store/userStore';
import axios from 'axios';
import { createAuthHeaders } from '../../lib/utils';
import PubLayout from '../components/PubLayout';
import styles from './Page.module.css';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import TopStatusBar from '../components/TopStatusBar';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';
import { ValidateCtaToast } from '../components/ValidateCtaToast';
import CustomButton from '../components/CustomButton';
import { useRouter } from 'next/navigation';
import NatalChart from '../components/NatalChart';
import { useDeviceType } from '../hooks/useDeviceType';
import ChartExplanationSection from '../components/ChartExplanationSection';
import debounce from 'lodash/debounce';

interface Location {
  display_name: string;
  lat: string;
  lon: string;
}

interface PlanetaryPosition {
  latitude: number;
  longitude: number;
}

interface NatalChartData {
  userid: string;
  sunsign: string;
  moonsign: string;
  ascendantsign: string;
  planets: {
    sun: PlanetaryPosition;
    moon: PlanetaryPosition;
    mercury: PlanetaryPosition;
    venus: PlanetaryPosition;
    mars: PlanetaryPosition;
    jupiter: PlanetaryPosition;
    saturn: PlanetaryPosition;
  };
  interpretation?: string;
}

interface BirthLocationData {
  userlocationid: number;
  userid: number;
  locationtype: string;
  displayname: string;
  latitude: number;
  longitude: number;
  locationtext: string | null;
  timezone: string;
  createdAt: string;
  updatedAt: string;
}

interface ChartRequestData {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  timezone: string;
  latitude: number;
  longitude: number;
  locationtext: string;
}

interface KeyboardNavigationState {
  highlightedIndex: number;
}

const ChartRequestForm: React.FC<{
  onSubmit: (data: ChartRequestData) => Promise<void>;
}> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<ChartRequestData>({
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
    day: new Date().getDate(),
    hour: 12,
    minute: 0,
    second: 0,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    latitude: 0,
    longitude: 0,
    locationtext: ''
  });

  // Location search state
  const [locationSearch, setLocationSearch] = useState('');
  const [locationResults, setLocationResults] = useState<Location[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [keyboardNav, setKeyboardNav] = useState<KeyboardNavigationState>({
    highlightedIndex: -1
  });

  // Date and time input states
  const [dateInput, setDateInput] = useState(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  });
  const [timeInput, setTimeInput] = useState('12:00');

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

  // Input handlers
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    setDateInput(newDate);
    
    if (newDate) {
      const [year, month, day] = newDate.split('-').map(Number);
      setFormData(prev => ({
        ...prev,
        year,
        month,
        day
      }));
    }
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = e.target.value;
    setTimeInput(newTime);
    
    if (newTime) {
      const [hour, minute] = newTime.split(':').map(Number);
      setFormData(prev => ({
        ...prev,
        hour,
        minute
      }));
    }
  };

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
    setFormData(prev => ({
      ...prev,
      latitude: parseFloat(location.lat),
      longitude: parseFloat(location.lon),
      locationtext: location.display_name
    }));
    setSelectedLocation(location.display_name);
    setLocationResults([]);
    setLocationSearch('');
    setKeyboardNav({ highlightedIndex: -1 });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.chartForm}>
      <h2>Generate Your Natal Chart</h2>
      
      <div className={styles.formGroup}>
        <label htmlFor="birth-date">Birth Date</label>
        <input
          id="birth-date"
          type="date"
          value={dateInput}
          onChange={handleDateChange}
          required
          max={new Date().toISOString().split('T')[0]}
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="birth-time">Birth Time</label>
        <input
          id="birth-time"
          type="time"
          value={timeInput}
          onChange={handleTimeChange}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="birth-location">Birth Location</label>
        <div className={styles.locationInputWrapper}>
        <input
            id="birth-location"
            type="text"
            value={locationSearch}
            onChange={handleLocationSearchChange}
            onKeyDown={handleKeyDown}
            placeholder="Enter city name..."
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
          id="location-results"
            className={styles.locationResults}
            onMouseDown={(e) => e.preventDefault()}
          role="listbox"
        >
            {locationResults.map((location, index) => (
            <div
                key={index}
              id={`location-option-${index}`}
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

      <button 
        type="submit" 
        className={styles.submitButton}
        disabled={!selectedLocation}
      >
        Generate Chart
      </button>
    </form>
  );
};

const NatalChartPage: React.FC = () => {
  const token = useAuthConfig();
  const [chartData, setChartData] = useState<NatalChartData | null>(null);
  const [isLoadingChart, setIsLoadingChart] = useState(true);
  const [isPolling, setIsPolling] = useState(false);
  const [pollFailed, setPollFailed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const user = useUserStore((state) => state.user);
  const router = useRouter();
  const deviceType = useDeviceType();

  // Birth data state
  const [showBirthData, setShowBirthData] = useState<boolean>(false);
  const [birthData, setBirthData] = useState<BirthLocationData | null>(null);
  const [isLoadingBirthData, setIsLoadingBirthData] = useState<boolean>(false);

  // Fetch natal chart data
  useEffect(() => {
    if (!user) {
      setIsLoadingChart(false);
      return;
    }

    const fetchNatalChart = async () => {
      if (!token || token === 'invalid token') {
        setIsLoadingChart(false);
        return;
      }

      const headers = createAuthHeaders(token);
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/natalcharts/`,
          headers
        );
        setChartData(response.data);
      } catch (error: any) {
        if (error.response?.status !== 404) {
          setError('There was an error fetching your natal chart. Please try again later.');
        } else {
          console.log('Did not find your chart.');
        }
      } finally {
        setIsLoadingChart(false);
      }
    };

    fetchNatalChart();
  }, [token, user]);

  // Poll for interpretation data
  useEffect(() => {
    if (chartData && !chartData.interpretation && token) {
      setIsPolling(true);
      setPollFailed(false);
      let attempts = 0;
      const headers = createAuthHeaders(token);
      const interval = setInterval(async () => {
        attempts++;
        try {
          const response = await axios.get(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/natalcharts/`,
            headers
          );
          if (response.data.interpretation) {
            setChartData(response.data);
            clearInterval(interval);
            setIsPolling(false);
          } else if (attempts >= 150) { // After 1 minute of polling
            clearInterval(interval);
            setIsPolling(false);
            setPollFailed(true);
          }
        } catch (error) {
          console.error('Polling error:', error);
          clearInterval(interval);
          setIsPolling(false);
        }
      }, 400);
      return () => clearInterval(interval);
    }
  }, [chartData, token]);

  // Fetch birth data when toggled
  useEffect(() => {
    const fetchBirthData = async () => {
      if (!token || !user) return;
      
      setIsLoadingBirthData(true);
      try {
        const config = createAuthHeaders(token);
        const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/userlocations?locationtype=birth`;
        const response = await axios.get<BirthLocationData>(url, config);
        setBirthData(response.data);
      } catch (err) {
        console.error('Error fetching birth data:', err);
      } finally {
        setIsLoadingBirthData(false);
      }
    };

    if (showBirthData && !birthData) {
      fetchBirthData();
    }
  }, [showBirthData, birthData, token, user]);

  const handleChartRequest = async (data: ChartRequestData) => {
    if (!token || !user) return;

    setIsLoadingChart(true);
    const headers = createAuthHeaders(token);
    
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/natalcharts/`,
        data,
        headers
      );
      setChartData(response.data);
      setError(null);
    } catch (error: any) {
      if (error.response?.status === 400) {
        setError('You already have a natal chart generated. Please refresh the page to view it.');
      } else {
        setError('There was an error generating your natal chart. Please try again later.');
      }
    } finally {
      setIsLoadingChart(false);
    }
  };

  const toggleBirthData = () => {
    setShowBirthData(prev => !prev);
  };

  return (
    <PubLayout>
      <BreadcrumbComponent location="Natal Chart" />
      {user ? (
        <TopStatusBar />
      ) : (
        <>
          <div className={styles.statusbar}>
            <LogoComponent />
          </div>
          <div className={styles.loginSignup}>
            <LoginOrSignup />
          </div>
        </>
      )}
      <div className={styles.contentContainer}>
        <div className={styles.content}>
          <h1>Your Natal Chart</h1>
        </div>
        
        <main className={styles.newmain}>
          {isLoadingChart && <div className={styles.loadingIndicator}>Loading your chart...</div>}
          
          {!isLoadingChart && !user && (
            <div className={styles.visitorMessage}>
              <h2>Sign up to generate your natal chart!</h2>
              <p>Create an account to access your personalized astrological natal chart.</p>
            </div>
          )}
          
          {!isLoadingChart && user && !chartData && !error && (
            <ChartRequestForm onSubmit={handleChartRequest} />
          )}
          
          {!isLoadingChart && chartData && (
            <>
              <div className={styles.chartContainer}>
                <NatalChart 
                  data={chartData} 
                  isPolling={isPolling} 
                  pollFailed={pollFailed}
                />
              </div>
              
              <ChartExplanationSection
                user={user}
                showBirthData={showBirthData}
                toggleBirthData={toggleBirthData}
                birthData={birthData}
                isLoading={isLoadingBirthData}
                isPolling={isPolling}
                pollFailed={pollFailed}
                chartData={chartData}
              />
            </>
          )}
        </main>
      </div>
      
      {error && (
        <div className={styles.error}>
          <p>{error}</p>
        </div>
      )}
      <ValidateCtaToast showOnLoad={user?.isEmailVerified === false} />
      <CustomButton type='close' onClick={() => router.back()}>
        Close
      </CustomButton>
    </PubLayout>
  );
};

export default NatalChartPage;
