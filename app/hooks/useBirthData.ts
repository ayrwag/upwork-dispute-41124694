// app/hooks/useBirthData.ts
import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { createAuthHeaders } from '../../lib/utils';

export interface BirthLocationData {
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

interface UseBirthDataReturn {
  birthData: BirthLocationData | null;
  isLoading: boolean;
  error: string | null;
  fetchBirthData: () => Promise<void>;
}

export const useBirthData = (
  token: string | null, 
  userId: string | null, 
  shouldFetch: boolean = false
): UseBirthDataReturn => {
  const [birthData, setBirthData] = useState<BirthLocationData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Use useCallback to memoize the function
  const fetchBirthData = useCallback(async () => {
    if (!token || !userId) return;
      
    setIsLoading(true);
    try {
      const config = createAuthHeaders(token);
      const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/userlocations?locationtype=birth`;
      const response = await axios.get<BirthLocationData>(url, config);
      setBirthData(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching birth data:', err);
      setError('Failed to fetch birth location data');
    } finally {
      setIsLoading(false);
    }
  }, [token, userId]); // Add dependencies for fetchBirthData

  useEffect(() => {
    if (shouldFetch && !birthData && token && userId) {
      fetchBirthData();
    }
  }, [shouldFetch, token, userId, birthData, fetchBirthData]); // Now this is safe

  return {
    birthData,
    isLoading,
    error,
    fetchBirthData
  };
};
