// app/newreading/history/page.tsx
'use client';
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import axios, { AxiosRequestConfig } from 'axios';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '../../lib/utils';
import { format, isWithinInterval, subDays } from 'date-fns';
import { useTheme } from 'next-themes';
import { CoinTransactionSummary } from '../types';
import { PlayIcon } from '@heroicons/react/24/solid';
import Image from 'next/image';
import { useUserStore } from '../store/userStore';
import TransactionModal from '../components/TransactionModal';

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  if (isWithinInterval(date, { start: subDays(now, 5), end: now })) {
    return format(date, 'EEEE');
  }
  return format(date, 'MM-dd-yyyy hh:mm a');
};

const TransactionHistoryPage: React.FC = () => {
  const [transactions, setTransactions] = useState<CoinTransactionSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<CoinTransactionSummary | null>(null);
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

  const handleRowClick = useCallback((transaction: CoinTransactionSummary) => {
    setSelectedTransaction(transaction);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedTransaction(null);
  }, []);

  const formattedTransactions = useMemo(() => {
    let runningTotal = 0;
    return transactions.map((item, index) => {
      runningTotal += Number(item.amount);
      return (
        <tr key={`${item.id}-${index}`} 
            className={`cursor-pointer bg-opacity-60 hover:bg-purple-200 ${index % 6 < 3 ? 'bg-white' : 'bg-gray-100'}`}
            onClick={() => handleRowClick(item)}
            style={{ willChange: 'transform' }}>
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
    });
  }, [transactions, handleRowClick]);

  return (
    <div className="min-h-screen flex flex-col relative">
      {domLoaded && (
        <Image
          src="/historybackground.png"
          alt="Background"
          fill
          style={{
            zIndex: -11,
            objectFit: 'cover',
            willChange: 'transform'
          }}
        />
      )}
      <div className="header bg-neutral text-white text-center p-6">
        <h1 className="text-3xl font-bold">Coin Transaction History</h1>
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
              {formattedTransactions}
            </tbody>
          </table>
        )}
      </main>
      <button type='button' className='fixed bottom-4 right-4 btn btn-primary' onClick={() => router.push('/newreading')}>
        Close
      </button>
      {isModalOpen && selectedTransaction && (
        <TransactionModal
          transaction={selectedTransaction}
          closeModal={closeModal}
        />
      )}
    </div>
  );
};

export default TransactionHistoryPage;
