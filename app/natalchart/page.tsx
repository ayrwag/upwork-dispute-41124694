// app/natalchart/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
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
import NatalChart from '../components/natalcomponents/NatalChart';
import { useDeviceType } from '../hooks/useDeviceType';
import ChartExplanationSection from '../components/natalcomponents/ChartExplanationSection';
import ChartRequestForm from '../components/natalcomponents/ChartRequestForm';
import { ChartRequestData } from '../hooks/useNatalChart';
import debounce from 'lodash/debounce';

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
            <ChartRequestForm 
              onSubmit={handleChartRequest} 
              isLoading={isLoadingChart}
            />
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
