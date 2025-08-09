// app/analytics/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import withAuth from '../hooks/withAuth';
import { useRouter } from 'next/navigation';
import ReadingChartsComponent from '../components/ReadingChartsComponent';
import CardChartsComponent from '../components/CardChartsComponent';
import AALayout from '../components/AALayout';
import styles from '../components/AALayout.module.css'
import pageStyles from './page.module.css';
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import Spinner from '../components/Spinner';
import CustomButton from '../components/CustomButton';
import { createAuthHeaders } from '@/lib/utils';
import axios from 'axios';

const AnalyticsPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasData, setHasData] = useState<boolean>(false);
  const router = useRouter();
  const user = useUserStore((state) => state.user);
  const token = useAuthConfig();
  const firstName = user?.firstName || undefined;

  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
  
  useSessionManagement(checkTokenAndLogout);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Check if user has any analytics data
  useEffect(() => {
    if (!user || isLoading || !token || token === 'invalid token') return;

    const checkForData = async () => {
      try {
        const headers = createAuthHeaders(token);

        // TODO Provide a single API endpoint to check for presence of analytics data
        // Check for card data
        const cardResponse = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/stats/card/${user.userId}`, headers);
        if (cardResponse.status === 200) {
          const cardData = cardResponse.data;
          if (cardData && cardData.length > 0) {
            setHasData(true);
            return;
          }
        }

        // Check for reading data
        const readingResponse = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/users/readings`, headers);
        if (readingResponse.status === 200) {
          const readingData = readingResponse.data;
          if (readingData && readingData.length > 0) {
            setHasData(true);
            return;
          }
        }

        setHasData(false);
      } catch (error) {
        console.error('Error checking for analytics data:', error);
        setHasData(false);
      }
    };

    checkForData();
  }, [user, isLoading, token]);
  
  return (
    <AALayout>
      <BreadcrumbComponent location="Analytics" />
      <div className={styles.contentContainer}>
        <div className={styles.content}>
          <h1>{firstName ? `${firstName}'s` : 'Your' } Analytics</h1>
        </div>
        <main className={styles.newmain}>
          <p className="ml-5 text-gray-600">
            {!hasData
              ? "Reading analytics will be available starting after your first reading."
              : "Discover insights about your tarot journey and reading patterns"}
          </p>
          {isLoading ? (
            <div className="flex min-h-96 w-full items-center justify-center rounded-[18px] bg-[#f4faff] shadow-analytics">
              <Spinner />
            </div>
          ) : (
            <div className={`${pageStyles.analyticsContainer} space-y-8`}>
              <div className="rounded-[18px] bg-[#f4faff] p-6 shadow-analytics">
                <h2 className="mb-4 text-xl font-semibold text-gray-800">
                  Card Insights
                </h2>
                <div className={`${pageStyles.blurContent} ${!hasData ? pageStyles.blurred : ""}`}>
                  <CardChartsComponent />
                </div>
              </div>
              {hasData && (
                <div className="relative rounded-[18px] bg-[#f4faff] p-6 shadow-analytics">
                  <h2 className="mb-4 text-xl font-semibold text-gray-800">
                    Reading Patterns
                  </h2>
                  <ReadingChartsComponent />
                </div>
              )}
            </div>
          )}
          {/* Blur overlay - only show when no data */}
          {!hasData && <div className={pageStyles.blurOverlay}></div>}

          {/* Upgrade prompt - only show when no data */}
          {!hasData && !isLoading && (
            <div className={pageStyles.upgradePrompt}>
              <div className="my-2 text-4xl">🔮</div>
              <h3>Unlock Full Analytics</h3>
              <p>
                Complete your first reading to see detailed insights about your
                tarot journey
              </p>
              <button
                className={pageStyles.upgradeButton}
                onClick={() => router.push("/market")}
              >
                Start Your First Reading
              </button>
            </div>
          )}
        </main>
      </div>
      <CustomButton type='close' onClick={() => router.push('/myjourney')}>
        Close
      </CustomButton>
    </AALayout>
  );
};

export default withAuth(AnalyticsPage);
