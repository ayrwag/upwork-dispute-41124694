// app/newreading/history/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios, { AxiosRequestConfig } from 'axios';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '../../lib/utils';
import { ReadingHistory } from '../types';
import { format, isWithinInterval, subDays } from 'date-fns'; // For date manipulation
import { useTheme } from "next-themes";
import { PlayIcon } from '@heroicons/react/24/solid';
import DarkModeImage from "../components/DarkModeImage";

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
  const { theme } = useTheme();

  useEffect(() => {
    if (!token || token === 'invalid token') return;
    const fetchHistory = async (headers: AxiosRequestConfig) => {
      try {
        const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/users/readings`;
        const response = await axios.get(url, headers);
        setHistory(response.data);
      } catch (error) {
        console.error('Error fetching history:', error);
      } finally {
        setIsLoading(false);
      }
    };
    setDomLoaded(true);
    const headers = createAuthHeaders(token);
    fetchHistory(headers);
  }, [token]);

const handleRowClick = (readingId: string) => {
  router.push(`/reading/${readingId}`);
};

return (
    <div className="min-h-screen flex flex-col relative">
      <DarkModeImage
          src="/historybackground.png"
          alt="Background"
          theme={theme}
          layout="fill"
          style={{
              zIndex: -11,
              objectFit: 'cover'
          }}
      />
      <div className="header bg-neutral text-white text-center p-6">
        <h1 className="text-3xl font-bold">Reading History</h1>
      </div>
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isLoading || !domLoaded ? (
          <div>Loading...</div>
        ) : (
          <table className="min-w-full leading-normal bg-opacity-20">
            <thead>
              <tr className="text-left">
                <th>Spread</th>
                <th>Date</th>
                <th># Cards</th>
                <th>Deck</th>
                <th>Interpreted?</th>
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
                  <td>{item.iscomplete ? 'Yes' : 'No'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </main>
      <button type='submit' className='fixed bottom-4 right-4 btn btn-secondary' onClick={() => router.push('/newreading')}>
        Close
      </button>
    </div>
  );
};

export default HistoryPage;
