// app/newreading/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import withAuth from '../hooks/withAuth';
import NewReadingForm from '../components/readingcomponents/NewReadingForm';
import ReadingCanvas from '../components/readingcomponents/ReadingCanvas';
import { Reading, Layout } from '../types';
import axios from 'axios';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '../../lib/utils';
import { useRouter } from 'next/navigation';
import AALayout from '../components/AALayout';
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';

// Define the states as an enum or object for clarity
enum Phase {
  COLLECT_DATA = 'collectData',
  DISPLAY = 'display'
};

const NewReading: React.FC = () => {
  const [currentPhase, setCurrentPhase] = useState(Phase.COLLECT_DATA);
  const [reading, setReading] = useState<Reading | null>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [error, setError] = useState<string | undefined>(undefined);
  const token = useAuthConfig();
  const router = useRouter();
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);

  useSessionManagement(checkTokenAndLogout);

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
          console.log('Poll interpretation response:', response.data);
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
          console.error('API call failed:', error);
          retryCount++;
          if (retryCount >= maxRetries) {
            clearInterval(intervalId);
          }
        }
      };

      let response: any = await fetchInterpretation();
      if (!response?.data?.interpretation) {
        var intervalId = setInterval(fetchInterpretation, 5000);
        return () => clearInterval(intervalId);
      }
    };
    if (!layout || !layout.Stages || !reading) return;
    const lastStageIndex = reading.readingstages.length - 1;
    const lastStage = reading.readingstages[lastStageIndex];
    const lastLayoutStage = layout.Stages[lastStageIndex];

    if (lastLayoutStage.interpretationtype !== 'None' 
        && lastStage.interpretation?.interpretationid 
        && lastStage.interpretation.status !== "Complete") {
          pollInterpretation(reading);
    }
  }, [reading, layout, token]);

  const handleNewReadingFormSubmit = async (newReading: Reading) => {
    checkTokenAndLogout();
    if (!newReading) return;
    try {
      setReading(newReading);
      const headers = createAuthHeaders(token);
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts/${newReading.layoutid}`, headers);
      setLayout(response.data);
      setCurrentPhase(Phase.DISPLAY);
    } catch (error) {
      console.error('Error fetching layout:', error);
      // Handle error (e.g., show error message)
    }
  };

  const handleRequestInterpretation = async () => {
    checkTokenAndLogout();
    if (!reading) return;
    const lastStageIndex = reading.readingstages.length - 1;
    try {
      const headers = createAuthHeaders(token);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/interpretations`,
        { readingId: reading.readingid, stageId: reading.readingstages[reading.readingstages.length - 1].readingstageid }, headers
      );
      const updatedReading = { ...reading };
      updatedReading.readingstages[lastStageIndex].interpretation = response.data;
      updatedReading.iscomplete = true;
      setReading(updatedReading); // Update the state with the new reading
    } catch (error) {
      console.error('Error requesting interpretation:', error);
    }
  };

  // Handler for navigating stages (including skip logic)
  const handleNavigation = async (stageId: number) => {
    checkTokenAndLogout();
    if (!reading || !layout) return;
    try {
      const endpoint = stageId > reading.readingstages.length ? 'skip' : 'stages';
      const headers = createAuthHeaders(token);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/${reading.readingid}/${endpoint}`, {}, headers
      );
      setCurrentPhase(Phase.DISPLAY);
      setReading(response.data); // Update the state with the new reading
    } catch (error) {
      console.error('Error navigating stages:', error);
    }
  };

  return (
    <AALayout>
      <div className="min-h-screen flex flex-col">
        <div className="flex w-full">
          <span className="w-1/3"></span>
        <div className="w-1/3 text-center p-6 z-20 pointer-events-none">
          <h1 className="text-3xl font-bold pointer-events-auto">New Reading</h1>
        </div>
        <span className="w-1/3"></span>
      </div>
            <main className="flex-grow px-4 sm:px-6 lg:px-8 py-12">
          {currentPhase === Phase.COLLECT_DATA && (
              <NewReadingForm onFormSubmit={handleNewReadingFormSubmit} />
          )}
          {currentPhase === Phase.DISPLAY && reading && (
            <ReadingCanvas 
              reading={reading} 
              layout={layout}
              onRequestInterpretation={handleRequestInterpretation}
              onNavigate={handleNavigation}
              onCloseReading={() => location.reload()}
              error={error}
            />
          )}
        </main>
      </div>
    </AALayout>
  );
};

export default withAuth(NewReading);
