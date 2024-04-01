// app/do/page.tsx (Daily Outlook)
'use client';
import React, { useState } from 'react';
import DailyOutlookForm from '../components/readingcomponents/DailyOutlookForm';
import ReadingCanvas from '../components/readingcomponents/ReadingCanvas';
import { Reading, Layout } from '../types';
import axios from 'axios';
import { useAuthConfig, AuthConfig } from '../hooks/useAuthConfig';
import { useRouter } from 'next/navigation';

// Define the states as an enum or object for clarity
const State = {
  COLLECT_DATA: 'collectData',
  DISPLAY_ANIMATION: 'displayAnimation',
  FINAL_DISPLAY: 'finalDisplay',
};

const getDailyOutlookLayout = async (authConfig:AuthConfig): Promise<Layout> => {
    const readingLayout = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts/${process.env.NEXT_PUBLIC_DAILY_OUTLOOK_LAYOUT_ID}`, authConfig);
    return readingLayout.data;
}

const DailyOutlook: React.FC = () => {
  const [currentState, setCurrentState] = useState(State.COLLECT_DATA);
  const [reading, setReading] = useState<Reading | null>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const authConfig = useAuthConfig();
  const router = useRouter();

  const handleDailyOutlookFormSubmit = (newReading: Reading) => {
    const fetchData = async () => {
      if (authConfig) {
        setReading(newReading);
        const readingLayout = await getDailyOutlookLayout(authConfig);
        setLayout(readingLayout);
        setCurrentState(State.DISPLAY_ANIMATION);
      }
    };

    fetchData();
    console.log('Current state:', currentState, 'layout:', layout);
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
        setCurrentState(response.data.readingstages.length >= layout!.Stages.length ? State.FINAL_DISPLAY : State.DISPLAY_ANIMATION);
        console.log('Reading response:', response.data);
        setReading(response.data); // Update the state with the new reading
      } catch (error) {
        console.error('Error navigating stages:', error);
      }
    }
  };

  const handleCloseReading = () => {
    router.push('/');
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 flex flex-col bg-fixed" style={{ backgroundImage: `url('/weatherbackground.png')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="header bg-neutral text-white text-center p-6">
          <h1 className="text-3xl font-bold">Daily Outlook</h1>
        </div>
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {currentState === State.COLLECT_DATA && 
            <DailyOutlookForm onFormSubmit={handleDailyOutlookFormSubmit} layout={layout} />
          }
          {(currentState === State.DISPLAY_ANIMATION || currentState === State.FINAL_DISPLAY) && reading && (
            <ReadingCanvas
              reading={reading}
              layout={layout}
              onRequestInterpretation={handleRequestInterpretation}
              onNavigate={handleNavigation}
              onCloseReading={handleCloseReading}
            />
          )}
        </main>
      </div>
    </>
  );
};

export default DailyOutlook;
