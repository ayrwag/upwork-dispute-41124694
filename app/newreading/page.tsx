// app/newreading/page.tsx
'use client';
import React, { useState } from 'react';
import NewReadingForm from '../components/readingcomponents/NewReadingForm';
import ReadingCanvas from '../components/readingcomponents/ReadingCanvas';
import { Reading, Layout } from '../types';
import axios from 'axios';
import { AuthConfig, useAuthConfig } from '../hooks/useAuthConfig';
import { useRouter } from 'next/navigation';

// Define the states as an enum or object for clarity
const State = {
  COLLECT_DATA: 'collectData',
  DISPLAY_ANIMATION: 'displayAnimation',
  FINAL_DISPLAY: 'finalDisplay',
};

const NewReading: React.FC = () => {
  const [currentState, setCurrentState] = useState(State.COLLECT_DATA);
  const [reading, setReading] = useState<Reading | null>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const authConfig = useAuthConfig();
  const router = useRouter();

  const handleNewReadingFormSubmit = async (newReading: Reading) => {
    if (authConfig && newReading) {
      try {
        setReading(newReading);
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts/${newReading.layoutid}`, authConfig);
        setLayout(response.data);
        setCurrentState(State.DISPLAY_ANIMATION);
      } catch (error) {
        console.error('Error fetching layout:', error);
        // Handle error (e.g., show error message)
      }
    } else {
      console.log('Missing either authConfig or reading.');
    }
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
        // Assuming response.data contains the updated reading
        setReading(response.data); // Update the state with the new reading
      } catch (error) {
        console.error('Error navigating stages:', error);
      }
    }
  };

  const handleCloseReading = () => {
    router.push('/');
  };

  const handleExpandReadingFormSubmit = (updatedData: Reading) => {
    console.log('Updated data:', updatedData);
    let newState = State.DISPLAY_ANIMATION;
    if (updatedData && layout && layout.Stages) {
      if (updatedData.readingstages.length >= layout.Stages.length) {
        newState = State.FINAL_DISPLAY;
      }
    }
    setCurrentState(newState);
    console.log('Current state:', newState);
    setReading(updatedData);
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 flex flex-col bg-fixed" style={{ backgroundImage: `url('/readingbackground.png')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="header bg-neutral text-white text-center p-6">
          <h1 className="text-3xl font-bold">New Reading</h1>
        </div>
        <main className="flex-grow px-4 sm:px-6 lg:px-8 py-12">
          {currentState === State.COLLECT_DATA && (
              <NewReadingForm onFormSubmit={handleNewReadingFormSubmit} />
          )}
          {(currentState === State.DISPLAY_ANIMATION || currentState === State.FINAL_DISPLAY) && reading && (
            <ReadingCanvas 
              reading={reading} 
              layout={layout}
              isAnimating={false}
              isPolling={false}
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

export default NewReading;
