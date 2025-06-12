// app/market/[id]/page.tsx
'use client';
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import axios from 'axios';
import { Reading, Layout } from '../../types';
import ReadingCanvas from '../../components/readingcomponents/ReadingCanvas';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';
import AALayout from '../../components/AALayout';
import styles from '../../components/AALayout.module.css';
import { useUserStore } from '../../store/userStore';
import { BreadcrumbComponent } from '../../components/BreadcrumbComponent';
import { ValidateCtaToast } from '../../components/ValidateCtaToast';
import { useSessionManagement } from '../../hooks/useSessionManagement';
import withAuth from '../../hooks/withAuth';
import { useRouter } from 'next/navigation';

const MarketDisplay: React.FC = () => {
  const params = useParams();
  const id = params.id as string;
  const [reading, setReading] = useState<Reading | null>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [error, setError] = useState<string | undefined>(undefined);
  const token = useAuthConfig();
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
  const { user } = useUserStore();
  const router = useRouter();
  const [isOld, setIsOld] = useState(false);

  useSessionManagement(checkTokenAndLogout);

  useEffect(() => {
    if (!id) {
      setError('No reading ID provided.');
      return;
    }

    const fetchReadingAndLayout = async (readingId: string) => {
      checkTokenAndLogout();
      try {
        const headers = createAuthHeaders(token);

        const readingResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/${readingId}`,
          headers
        );

        if (!readingResponse.data) {
          setError('Reading not found. API returned an empty response for reading ID.');
          return;
        }

        setReading(readingResponse.data);

        const layoutResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts/${readingResponse.data.layoutid}`,
          headers
        );
        if (!layoutResponse.data) {
          setError('Layout not found. API returned an empty response for layout ID.');
          return;
        }
        setLayout(layoutResponse.data);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          setError(`Failed to load the reading or layout: ${error.response?.statusText || error.message}`);
        } else {
          setError(`Unexpected error: ${error}`);
        }
      }
    };

    fetchReadingAndLayout(id);
  }, [id, token, checkTokenAndLogout]);

  useEffect(() => {
    if (!reading) return;
    if (reading.timestamputc && new Date(reading.timestamputc) < new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)) {
      setIsOld(true);
    }
  }, [reading]);

  useEffect(() => {
    const pollInterpretation = async (reading: Reading) => {
      const lastStageIndex = reading.readingstages.length - 1;
      const interpretationId = reading.readingstages[lastStageIndex].interpretation?.interpretationid;
      if (!interpretationId) return;

      const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/interpretations/${interpretationId}`;
      let retryCount = 0;
      const maxRetries = 60;

      const fetchInterpretation = async () => {
        try {
          const headers = createAuthHeaders(token);
          const response = await axios.get(url, headers);
          if (response.data.interpretation) {
            setReading((currentReading: Reading | null) => {
              const updatedReading: Reading = { ...currentReading! };
              updatedReading.readingstages[lastStageIndex].interpretation = response.data;
              return updatedReading;
            });
            clearInterval(intervalId);
          } else {
            retryCount++;
            if (retryCount >= maxRetries) {
              clearInterval(intervalId);
              setError('I was unable to retrieve the interpretation. Please give me a minute and try again.');
              console.warn('Max retries exceeded for interpretation:', interpretationId);
            }
          }
        } catch (error) {
          retryCount++;
          if (retryCount >= maxRetries) {
            clearInterval(intervalId);
          }
        }
      };

      const intervalId = setInterval(fetchInterpretation, 5000);

      return () => clearInterval(intervalId);
    };

    if (reading && layout) {
      const lastStageIndex = reading.readingstages.length - 1;
      const lastStage = reading.readingstages[lastStageIndex];
      const lastLayoutStage = layout.Stages[lastStageIndex];

      if (
        lastLayoutStage.interpretationtype !== 'None' &&
        lastStage.interpretation?.interpretationid &&
        lastStage.interpretation.status !== 'Complete'
      ) {
        pollInterpretation(reading);
      }
    }
  }, [reading, layout, token]);

  const handleRequestInterpretation = async () => {
    checkTokenAndLogout();
    if (!reading) {
      setError('Cannot request interpretation: Reading data is missing.');
      return;
    }
    const lastStageIndex = reading.readingstages.length - 1;
    try {
      const headers = createAuthHeaders(token);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/interpretations`,
        { readingId: reading.readingid, stageId: reading.readingstages[lastStageIndex].readingstageid },
        headers
      );
      const updatedReading = { ...reading };
      updatedReading.readingstages[lastStageIndex].interpretation = response.data;
      updatedReading.iscomplete = true;
      setReading(updatedReading);
    } catch (error) {
      setError('Failed to request interpretation.');
      console.error('Error requesting interpretation:', error);
    }
  };

  const handleNavigation = async (stageId: number) => {
    checkTokenAndLogout();
    if (!reading || !layout) {
      setError('Cannot navigate stages: Reading or layout data is missing.');
      return;
    }
    try {
      const headers = createAuthHeaders(token);
      const endpoint = stageId > reading.readingstages.length ? 'skip' : 'stages';
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/${reading.readingid}/${endpoint}`,
        {},
        headers
      );
      setReading(response.data);
    } catch (error) {
      setError('Failed to navigate stages.');
      console.error('Error navigating stages:', error);
    }
  };

  return (
    <AALayout>
      <BreadcrumbComponent location="Reading Display" />
      <div className={styles.contentContainer}>
        <div className={styles.marketContent}>
          <h1>{layout?.name || 'Reading Display'}</h1>
          <p className={styles.description}>{layout?.introduction}</p>
          <main className={styles.mainContent}>
            {error ? (
              <p style={{ color: 'red' }}>{error}</p>
            ) : !reading || !layout ? (
              <div>Loading...</div>
            ) : (
              <ReadingCanvas
                reading={reading}
                layout={layout}
                isOld={isOld}
                onRequestInterpretation={handleRequestInterpretation}
                onNavigate={handleNavigation}
                onCloseReading={() => router.back()}
                error={error}
              />
            )}
          </main>
        </div>
      </div>
      <div>
        <ValidateCtaToast showOnLoad={user?.isEmailVerified === false} />
      </div>
    </AALayout>
  );
};

export default withAuth(MarketDisplay);
