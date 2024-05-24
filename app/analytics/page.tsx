// app/transactions/page.tsx
'use client';
import React, { useState, useEffect, useCallback } from 'react';
import withAuth from '../hooks/withAuth';
import { useRouter } from 'next/navigation';
import ReadingChartsComponent from '../components/ReadingChartsComponent';
import CardChartsComponent from '../components/CardChartsComponent';

const AnalyticsPage: React.FC = () => {
  const router = useRouter();

  return (
    <div className="relative min-h-screen flex flex-col">
      <div className="header bg-neutral text-white text-center p-6">
        <h1 className="text-3xl font-bold">Your Analytics</h1>
      </div>
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <CardChartsComponent />
        <ReadingChartsComponent />
      </main>
      <button type='button' className='fixed bottom-4 right-4 btn btn-primary' onClick={() => router.push('/myjourney')}>
        Close
      </button>
    </div>
  );
};

export default withAuth(AnalyticsPage);
