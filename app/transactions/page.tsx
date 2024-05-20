// app/newreading/history/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios, { AxiosRequestConfig } from 'axios';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '../../lib/utils';
import { format, isWithinInterval, subDays } from 'date-fns'; // For date manipulation
import { useTheme } from "next-themes";
import { CoinTransactionSummary } from '../types';
import { PlayIcon } from '@heroicons/react/24/solid';
import DarkModeImage from "../components/DarkModeImage";
import { useUserStore } from '../store/userStore';

const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    if (isWithinInterval(date, { start: subDays(now, 5), end: now })) {
      return format(date, 'EEEE'); // Day of the week
    }
    return format(date, 'MM-dd-yyyy hh:mm a'); // Full date
};
  
const HistoryPage: React.FC = () => {
  const [transactions, setTransactions] = useState<CoinTransactionSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const token = useAuthConfig();
  const [domLoaded, setDomLoaded] = useState(false);
  const { theme } = useTheme();
  const user = useUserStore((state) => state.user);

  useEffect(() => {
    if (!token || token === 'invalid token') return;
    const fetchTransactions = async (headers: AxiosRequestConfig) => {
      try {
        const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/cointransactions/user/${user!.userId}`;
        const response = await axios.get(url, headers);
        setTransactions(response.data);
      } catch (error) {
        console.error('Error fetching history:', error);
      } finally {
        setIsLoading(false);
      }
    };
    setDomLoaded(true);
    const headers = createAuthHeaders(token);
    fetchTransactions(headers);
  }, [token, user]);

const handleRowClick = (type: string, id: number) => {
  if (type === 'Nonread') {
    router.push(`/nonread/${id}`);
    return;
  }
  router.push(`/read/${id}`);
};

let runningTotal = 0;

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
                <th>Description</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((item, index) => {
                runningTotal += Number(item.amount);
                return (
                  <tr key={item.id} 
                      className={`cursor-pointer bg-opacity-60 hover:bg-purple-200 ${index % 6 < 3 ? 'bg-white' : 'bg-gray-100'}`}
                      onClick={() => handleRowClick(item.type, item.id)}>
                    <td>
                      <PlayIcon className="inline-block h-5 w-5 text-blue-500" /> {item.description}
                    </td>
                    <td title={format(new Date(item.timestamp), 'MM-dd-yyyy hh:mm a')}>
                      {formatDate(item.timestamp)}
                    </td>
                    <td>{item.amount}</td>
                    <td>{runningTotal}</td>
                  </tr>
                );
              })}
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
