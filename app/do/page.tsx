// app/do/page.tsx (Daily Outlook)
'use client';
import React, { useState, useEffect } from 'react';
import DailyOutlookForm from '../components/readingcomponents/DailyOutlookForm';
import ReadingCanvas from '../components/readingcomponents/ReadingCanvas';
import { Reading, Layout } from '../types';
import axios from 'axios';
import { useAuthConfig, AuthConfig } from '../hooks/useAuthConfig';
import { useRouter } from 'next/navigation';

enum Phase {
  PRECHECK = 'precheck',
  COLLECT_DATA = 'collectData',
  DISPLAY = 'display',
};

const DailyOutlook: React.FC = () => {
  const [currentPhase, setCurrentPhase] = useState(Phase.PRECHECK);
  const [reading, setReading] = useState<Reading | null>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [isPolling, setIsPolling] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const authConfig = useAuthConfig();
  const router = useRouter();

  useEffect(() => {
    const fetchDailyOutlookLayout = async () => {
      if (!authConfig) {
        console.log('No auth config found during layout fetch.');
        return;
      }
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts/${process.env.NEXT_PUBLIC_DAILY_OUTLOOK_LAYOUT_ID}`, authConfig);
        setLayout(response.data);
      } catch (error) {
        console.error('Error fetching layout data:', error);
      }
    };

    if (currentPhase === Phase.PRECHECK) {
      if (authConfig) {
        fetchDailyOutlookLayout();
      }
    }
  }, [currentPhase, authConfig]);

  useEffect(() => {
    setCurrentPhase(Phase.COLLECT_DATA);
  }, [layout]);

  const pollInterpretation = async (authConfig: AuthConfig, reading: Reading) => {
    const lastStageIndex = reading.readingstages.length - 1;
    const interpretationId = reading.readingstages[lastStageIndex].interpretation?.interpretationid;

    const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/interpretations/${interpretationId}`;
    let retryCount = 0;
    const maxRetries = 5;

    const fetchInterpretation = async () => {
      try {
        const response = await axios.get(url, authConfig);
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
            console.error('Max retries exceeded for interpretation:', interpretationId);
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

  useEffect(() => {
    console.log('useEffect', reading, layout);
    console.log('reading:', reading);
    if (authConfig && layout && layout.Stages && reading) {
      const lastStageIndex = reading.readingstages.length - 1;
      const lastStage = reading.readingstages[lastStageIndex];
      const lastLayoutStage = layout.Stages[lastStageIndex];

      if (lastLayoutStage.interpretationtype !== 'None' 
          && lastStage.interpretation?.interpretationid 
          && lastStage.interpretation.status !== "Complete") {
        pollInterpretation(authConfig, reading);
      }
    }
  }, [authConfig, reading, layout]);

  const handleDailyOutlookFormSubmit = (newReading: Reading) => {
    const fetchData = async () => {
      if (authConfig) {
        setReading(newReading);
        setCurrentPhase(Phase.DISPLAY);
      }
    };

    fetchData();
    console.log('Current Phase:', currentPhase, 'layout:', layout);
  };

  const handleRequestInterpretation = async () => {
    if (authConfig && reading) {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/interpretations`,
          { readingId: reading.readingid, stageId: reading.readingstages[reading.readingstages.length - 1].readingstageid },
          authConfig
        );
        const updatedReading = { ...reading };
        const lastStageIndex = updatedReading.readingstages.length - 1;
        updatedReading.readingstages[lastStageIndex].interpretation = response.data;
        updatedReading.iscomplete = true;
        setReading(updatedReading); // Update the state with the new reading
      } catch (error) {
        console.error('Error requesting interpretation:', error);
      }
    }
  };

  // Handler for navigating stages (including skip logic)
  const handleNavigation = async (stageId: number) => {
    if (authConfig && reading) {
      try {
        const endpoint = stageId > reading.readingstages.length ? 'skip' : 'stages';
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/${reading.readingid}/${endpoint}`, {}, authConfig
        );
        setCurrentPhase(Phase.DISPLAY);
        console.log('Reading response:', response.data);
        setIsAnimating(true);
        setReading(response.data); // Update the state with the new reading
      } catch (error) {
        console.error('Error navigating stages:', error);
      }
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 flex flex-col bg-fixed" style={{ backgroundImage: `url('/weatherbackground.png')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="header bg-neutral text-white text-center p-6">
          <h1 className="text-3xl font-bold">Daily Outlook</h1>
        </div>
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {currentPhase === Phase.COLLECT_DATA && 
            <DailyOutlookForm onFormSubmit={handleDailyOutlookFormSubmit} layout={layout} />
          }
          {(currentPhase === Phase.DISPLAY) && reading && (
            <ReadingCanvas
              reading={reading}
              layout={layout}
              isAnimating={isAnimating}
              isPolling={isPolling}
              onRequestInterpretation={handleRequestInterpretation}
              onNavigate={handleNavigation}
              onCloseReading={() => router.push('/')}
            />
          )}
        </main>
      </div>
    </>
  );
};

export default DailyOutlook;
