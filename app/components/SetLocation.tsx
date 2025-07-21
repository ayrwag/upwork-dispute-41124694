// app/components/SetLocation.tsx
'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { DateTime } from 'luxon';
import { useAuthConfig } from '@/app/hooks/useAuthConfig';
import { LocationSearchResult } from '../hooks/useLocation';
import { createAuthHeaders } from '@/lib/utils';
import LocationSearch from '../components/natalcomponents/LocationSearch';
import styles from './ChangePersonalInfo.module.css';

interface SetLocationFormProps {
  onLocationSaved?: (locationData: any) => void;
}

const SetLocationForm: React.FC<SetLocationFormProps> = ({ onLocationSaved }) => {
  const [locationError, setLocationError] = useState<string | null>(null);
  const [locationSuccess, setLocationSuccess] = useState<string | null>(null);
  const [locationData, setLocationData] = useState<LocationSearchResult>({
    latitude: 0,
    longitude: 0,
    displayname: ''
  });
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const token = useAuthConfig();

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const headers = createAuthHeaders(token);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/userLocations/`,
        { ...locationData },
        headers
      );
      setLocationSuccess('Saved!');

      if (onLocationSaved) {
        onLocationSaved(locationData);
      }

      setTimeout(() => {
        setLocationSuccess(null);
        setLocationData({
          latitude: 0,
          longitude: 0,
          displayname: ''
        });
      }, 1800);
    } catch (error) {
      console.error(error);
      setLocationError('Failed to update personal information. Please try again later.');
    }
  };

  const handleLocationSelect = (location: {
    displayName: string;
    latitude: number;
    longitude: number;
    locationText: string
  }) => {
    const timezoneName = typeof window !== 'undefined' ? DateTime.local().zoneName : null;

    setLocationData(prev => ({
      ...prev,
      latitude: location.latitude,
      longitude: location.longitude,
      locationtext: location.locationText,
      displayname: location.displayName,
      locationtype: 'current',
      timezone: timezoneName
    }));
    setSelectedLocation(location.displayName);
  };

  // useEffect(() => {

  // };

  return (
    <div className={styles.form}>
      <p className={styles.description}>Enter your city:</p>
      {locationError && <p className={styles.error}>{locationError}</p>}
      {locationSuccess && <p className={styles.success}>{locationSuccess}</p>}
      <form onSubmit={handleFormSubmit}>
        <div className={styles.inputWrapper}>
          <LocationSearch onLocationSelect={handleLocationSelect} placeholder="Enter city name..." />
        </div>
        <div>
          <button
            className={styles.button}
            type="submit"
            disabled={!locationData}
          >
            Update my location
          </button>
        </div>
      </form>
    </div>
  );
};

export default SetLocationForm;
