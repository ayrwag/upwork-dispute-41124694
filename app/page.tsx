'use client';
import React from 'react';
import MainLayout from './components/MainLayout';
import LandingPage from './components/LandingPage';

export default function Home() {
  return (
    <MainLayout>
      <div style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
        <LandingPage />
      </div>
    </MainLayout>
  );
}
