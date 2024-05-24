'use client';
import React, { useState } from 'react';
import AtmosphericArcanaNav from './components/AtmosphericArcanaNav';
import LandingPage from './components/LandingPage';

export default function Home() {
  // State to toggle between components
  const [showLandingPage, setShowLandingPage] = useState(false);

  // Function to toggle the state
  const toggleView = () => {
    setShowLandingPage(!showLandingPage);
  };

  return (
    <div style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      {!showLandingPage && <AtmosphericArcanaNav />}
      {showLandingPage && <LandingPage />}
      <button
        style={{
          position: 'absolute',
          left: 0,
          bottom: 0,
          padding: '10px 20px',
        }}
        onClick={toggleView}
      >
        Toggle View
      </button>
    </div>
  );
}
