// app/reading/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import withAuth from '../hooks/withAuth';
import { useRouter } from 'next/navigation';
import axios, { AxiosRequestConfig } from 'axios';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '../../lib/utils';
import { ReadingHistory } from '../types';
import { format, isWithinInterval, subDays } from 'date-fns';
import { PlayIcon } from '@heroicons/react/24/solid';
import AALayout from '../components/AALayout';
import styles from '../components/AALayout.module.css';
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import CustomButton from '../components/CustomButton';
import FavoriteComponent from '../components/FavoriteComponent';
import { useDeviceType } from '../hooks/useDeviceType';

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  if (isWithinInterval(date, { start: subDays(now, 5), end: now })) {
    return format(date, 'EEEE');
  }
  return format(date, 'MM-dd-yyyy hh:mm a');
};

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

  const handleRowClick = (readingId: string) => {
    checkTokenAndLogout();
    router.push(`/reading/${readingId}`);
  };

  const handleActionClick = (event: React.MouseEvent, buttonUrl: string) => {
    event.stopPropagation();
    router.push(buttonUrl);
  };

  const getActionButton = (layoutId: string, isComplete: boolean, timestamp: string, readingId: string) => {
    const age = Math.floor((new Date().getTime() - new Date(timestamp).getTime()) / (1000 * 60 * 60 * 24));

    if (age > 7) {
      return null;
    }

    const isDailyOutlook = layoutId === process.env.NEXT_PUBLIC_DAILY_OUTLOOK_LAYOUT_ID;
    let buttonUrl = '';
    const buttonText = isComplete ? 'View' : 'Resume';
    if (isDailyOutlook) {
      buttonUrl = age === 0 ? `/do/${deviceType === 'mobile' ? 'm/' : ''}reading` : `${deviceType === 'mobile' ? '/market/m/' : '/do/'}${readingId}`;
    } else {
      buttonUrl = `/market/${deviceType === 'mobile' ? 'm/' : ''}${readingId}`;
    }

    return (
      <CustomButton
        type='action'
        onClick={(event) => handleActionClick(event, buttonUrl)}
        overrideStyles={{ padding: '0.2rem 0.45rem', fontSize: '0.875rem', borderRadius: '0.75rem' }}
      >
        {buttonText}
      </CustomButton>
    );
  };

  return (
    <AALayout>
      <BreadcrumbComponent location="Reading History" />
      <div className={styles.contentContainer}>
        <div className={styles.content}>
          <h1>Reading History</h1>
        </div>
        <main className={styles.newmain}>
          {isLoading || !domLoaded ? (
            <div>Loading...</div>
          ) : (
            <>
              {history.length === 0 ? (
                <div>You have no reading history at this time. After you finish a reading, it will appear here.</div>
              ) : (
                <table className="min-w-full leading-normal bg-opacity-20">
                  <thead>
                    <tr className="text-left">
                      <th>Spread</th>
                      <th>Date</th>
                      <th># Cards</th>
                      <th>Deck</th>
                      <th>Keywords</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((item, index) => {
                      const readingIdNumber = Number(item.readingid);
                      const isFavorite = favorites[readingIdNumber] === true;

                      return (
                        <tr key={item.readingid}
                          className={`cursor-pointer bg-opacity-60 hover:bg-purple-200 ${index % 6 < 3 ? 'bg-white' : 'bg-gray-100'}`}
                          onClick={() => handleRowClick(item.readingid)}>
                          <td>
                            <PlayIcon className="inline-block h-5 w-5 text-blue-500" /> {item.layoutname}
                          </td>
                          <td title={format(new Date(item.timestamputc), 'MM-dd-yyyy hh:mm a')}>
                            {formatDate(item.timestamputc)}
                          </td>
                          <td>{item.cardcount}</td>
                          <td>{item.deckname}</td>
                          <td>
                            <div className={styles.inlineContainer}>
                              {isFavorite && (
                                <div className={styles.adjustDown} onClick={(e) => e.stopPropagation()}>
                                  <FavoriteComponent 
                                    entityType="reading" 
                                    entityId={readingIdNumber} 
                                    isFavoriteOverride={isFavorite}
                                  />
                                </div>
                              )}
                              {item.keywords}
                            </div>
                          </td>
                          <td>{getActionButton(item.layoutid, item.iscomplete, item.timestamputc, item.readingid)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </>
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
