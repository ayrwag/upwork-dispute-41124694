// app/hooks/useNatalChart.ts
import { useState, useEffect } from 'react';
import axios from 'axios';
import { createAuthHeaders } from '../../lib/utils';

interface PlanetaryPosition {
  latitude: number;
  longitude: number;
}

interface PlanetaryData {
  sun: PlanetaryPosition;
  moon: PlanetaryPosition;
  mars: PlanetaryPosition;
  venus: PlanetaryPosition;
  saturn: PlanetaryPosition;
  jupiter: PlanetaryPosition;
  mercury: PlanetaryPosition;
}

export interface NatalChartData {
  userid: string;
  sunsign: string;
  moonsign: string;
  ascendantsign: string;
  planets: PlanetaryData;
  interpretation?: string;
}

export interface ChartRequestData {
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

interface UseNatalChartReturn {
  chartData: NatalChartData | null;
  isLoading: boolean;
  isPolling: boolean;
  pollFailed: boolean;
  error: string | null;
  generateChart: (data: ChartRequestData) => Promise<void>;
}

export const useNatalChart = (token: string | null, userId: string | null): UseNatalChartReturn => {
  const [chartData, setChartData] = useState<NatalChartData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isPolling, setIsPolling] = useState(false);
  const [pollFailed, setPollFailed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch natal chart data
  useEffect(() => {
    if (!userId || !token || token === 'invalid token') {
      setIsLoading(false);
      return;
    }

    const fetchNatalChart = async () => {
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
        setIsLoading(false);
      }
    };

    fetchNatalChart();
  }, [token, userId]);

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

  const generateChart = async (data: ChartRequestData) => {
    if (!token || !userId) return;

    setIsLoading(true);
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
      setIsLoading(false);
    }
  };

  return {
    chartData,
    isLoading,
    isPolling,
    pollFailed,
    error,
    generateChart
  };
};
