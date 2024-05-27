// app/analytics/page.tsx
'use client';
import React, { useState, useEffect, useCallback } from 'react';
import withAuth from '../hooks/withAuth';
import { useRouter } from 'next/navigation';
import ReadingChartsComponent from '../components/ReadingChartsComponent';
import CardChartsComponent from '../components/CardChartsComponent';
import AALayout from '../components/AALayout';
import styles from '../components/AALayout.module.css'
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';

const AnalyticsPage: React.FC = () => {
  const router = useRouter();
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);

  useSessionManagement(checkTokenAndLogout);

  return (
    <AALayout>
    <BreadcrumbComponent location="Analytics" />
    <div className="relative min-h-screen flex flex-col">
      <div className="header text-center p-6 z-20">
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
    </AALayout>
  );
};

export default withAuth(AnalyticsPage);
