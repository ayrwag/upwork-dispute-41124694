// app/reading/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import withAuth from '../hooks/withAuth';
import { useRouter } from 'next/navigation';
import axios, { AxiosRequestConfig } from 'axios';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '../../lib/utils';
import { ReadingHistory } from '../types';
import AALayout from '../components/AALayout';
import styles from '../components/AALayout.module.css';
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import CustomButton from '../components/CustomButton';
import { useDeviceType } from '../hooks/useDeviceType';
import DesktopReadingHistory from '../components/DesktopReadingHistory';
import MobileReadingHistory from '../components/MobileReadingHistory';

const HistoryPage: React.FC = () => {
  const [history, setHistory] = useState<ReadingHistory[]>([]);
  const [favorites, setFavorites] = useState<{ [key: number]: boolean }>({});
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const token = useAuthConfig();
  const [domLoaded, setDomLoaded] = useState(false);
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
  const deviceType = useDeviceType();

  useSessionManagement(checkTokenAndLogout);

  useEffect(() => {
    if (!token || token === 'invalid token') return;
    const fetchHistory = async (headers: AxiosRequestConfig) => {
      try {
        const historyUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/users/readings`;
        const response = await axios.get(historyUrl, headers);
        setHistory(response.data);
      } catch (error) {
        console.error('Error fetching history:', error);
        router.push('/error');
      } finally {
        setIsLoading(false);
      }
    };

    const fetchFavorites = async (headers: AxiosRequestConfig) => {
      try {
        const favoritesUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/favorites/type/reading`;
        const response = await axios.get(favoritesUrl, headers);
        const favoritesMap = response.data.reduce((acc: any, favorite: any) => {
          const entityId = Number(favorite.entityid);
          if (entityId) {
            acc[entityId] = true;
          }
          return acc;
        }, {});
        setFavorites(favoritesMap);
      } catch (error) {
        console.error('Error fetching favorites:', error);
      }
    };

    setDomLoaded(true);
    const headers = createAuthHeaders(token);
    fetchHistory(headers);
    fetchFavorites(headers);
  }, [token, router]);

  return (
    <AALayout>
      <BreadcrumbComponent location="Reading History" />
      <div className={styles.contentContainer}>
        <div className={styles.content}>
          <h1>Reading History</h1>
        </div>
        <main className={deviceType === 'mobile' ? styles.mainCompact : styles.newmain}>
          {isLoading || !domLoaded ? (
            <div>Loading...</div>
          ) : (
            history.length === 0 ? (
              <div>You have no reading history at this time. After you finish a reading, it will appear here.</div>
            ) : (
              deviceType === 'mobile' ? (
                <MobileReadingHistory history={history} favorites={favorites} />
              ) : (
                <DesktopReadingHistory history={history} favorites={favorites} />
              )
            )
          )}
        </main>
        <CustomButton type='close' onClick={() => router.back()}>
          Close
        </CustomButton>
      </div>
    </AALayout>
  );
};

export default withAuth(HistoryPage);
