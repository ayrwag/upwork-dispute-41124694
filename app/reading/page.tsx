// app/newreading/history/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import withAuth from '../hooks/withAuth';
import { useRouter } from 'next/navigation';
import axios, { AxiosRequestConfig } from 'axios';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '../../lib/utils';
import { ReadingHistory } from '../types';
import { format, isWithinInterval, subDays } from 'date-fns'; // For date manipulation
import { PlayIcon } from '@heroicons/react/24/solid';
import AALayout from '../components/AALayout';
import styles from '../components/AALayout.module.css';
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import CustomButton from '../components/CustomButton';

const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    if (isWithinInterval(date, { start: subDays(now, 5), end: now })) {
      return format(date, 'EEEE'); // Day of the week
    }
    return format(date, 'MM-dd-yyyy hh:mm a'); // Full date
};
  
const HistoryPage: React.FC = () => {
  const [history, setHistory] = useState<ReadingHistory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const token = useAuthConfig();
  const [domLoaded, setDomLoaded] = useState(false);
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);

  useSessionManagement(checkTokenAndLogout);

  useEffect(() => {
    if (!token || token === 'invalid token') return;
    const fetchHistory = async (headers: AxiosRequestConfig) => {
      try {
        const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/users/readings`;
        const response = await axios.get(url, headers);
        setHistory(response.data);
      } catch (error) {
        console.error('Error fetching history:', error);
        router.push('/error');
      } finally {
        setIsLoading(false);
      }
    };
    setDomLoaded(true);
    const headers = createAuthHeaders(token);
    fetchHistory(headers);
  }, [token, router]);

const handleRowClick = (readingId: string) => {
  checkTokenAndLogout();
  router.push(`/reading/${readingId}`);
};

return (
  <AALayout>
  <BreadcrumbComponent location="Reading History" />
  <div className={styles.contentContainer}>
      <div className={styles.content}>
        <h1>Reading History</h1>
      </div>
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
                  </tr>
                </thead>
                <tbody>
                  {history.map((item, index) => (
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
                      <td>{item.keywords}</td>
                    </tr>
                  ))}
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
