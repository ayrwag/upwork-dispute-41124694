// app/transactions/page.tsx
'use client';
import React, { useState, useEffect, useCallback } from 'react';
import withAuth from '../hooks/withAuth';
import { useRouter } from 'next/navigation';
import useApi from '../hooks/useApi';
import { format, isWithinInterval, subDays } from 'date-fns';
import { CoinTransactionSummary } from '../types';
import { PlayIcon } from '@heroicons/react/24/solid';
import { useUserStore } from '../store/userStore';
import TransactionModal from '../components/TransactionModal';
import AALayout from '../components/AALayout';
import styles from '../components/AALayout.module.css'
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import CustomButton from '../components/CustomButton';
import { useDeviceType } from '../hooks/useDeviceType';

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  if (isWithinInterval(date, { start: subDays(now, 5), end: now })) {
    return format(date, 'EEEE');
  }
  return format(date, 'MM-dd-yyyy hh:mm a');
};

const TransactionHistoryPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<CoinTransactionSummary | null>(null);
  const router = useRouter();
  const [domLoaded, setDomLoaded] = useState(false);
  const user = useUserStore((state) => state.user);
  const coins = useUserStore((state) => state.coins);
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
  const { response, callApi } = useApi<CoinTransactionSummary[]>();
  const deviceType = useDeviceType();
  const isMobile = deviceType === 'mobile';

  useSessionManagement(checkTokenAndLogout);

  useEffect(() => {
    if (user) {
      const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/cointransactions/user/${user.userId}`;
      callApi(url, 'get');
    }
    setDomLoaded(true);
  }, [user, callApi]);

  const handleRowClick = useCallback((transaction: CoinTransactionSummary) => {
    setSelectedTransaction(transaction);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedTransaction(null);
  }, []);

  if (!user) return;

  let acc = coins; // Initialize the accumulator with the current balance

  return (
    <AALayout>
    <BreadcrumbComponent location="Transaction History" />
    <div className={styles.contentContainer}>
      <div className={styles.content}>
        <h1>Cloud Coin Transactions</h1>
      </div>
      <main className={styles.newmain}>
        {!domLoaded && (
          <div>Loading...</div>
        )}
        <div className={styles.bottomSpace}>
          <CustomButton type='action' onClick={() => router.push('/getcoins')}>
            Purchase Cloud Coins
          </CustomButton>
          {domLoaded && response.data === null && (
            <div className={styles.content}>
              <h3>No Cloud Coin Transactions Yet</h3>
              <p>It looks like you don&apos;t have any Cloud Coin transactions at the moment.<br />
                 Cloud Coins are our exclusive currency that you can use to unlock special features, enhance your experience with premium readings, 
                 exclusive offers, and more on our site.</p>
              <p>Keep an eye on your Cloud Coin balance and transaction history right here.</p>
            </div>
          )}
          {domLoaded && response.data && (
            <table className={styles.customTable}>
              <thead>
                <tr className={styles.textLeft}>
                  <th>Description</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {response.data.map((item, index) => {
                  const currentTotal = acc;
                  acc -= Number(item.amount);

                  return (
                    <tr key={`${item.id}-${index}`}
                      className={`${styles.customRow} ${index % 6 < 3 ? styles.bgWhite : styles.bgGray100}`}
                      onClick={() => handleRowClick(item)}
                    >
                      <td className={styles.readingName}>
                        <PlayIcon className={styles.customIcon} /> {item.description}
                      </td>
                      <td className={styles.readingDate}>
                        <span>{formatDate(item.timestamp)}</span>
                        {isMobile && (
                          <span className={styles.incrementCost}>{item.amount}</span>
                        )}
                      </td>
                      {!isMobile ? (
                        <>
                          <td className={styles.textRight}>{item.amount}</td>
                          <td className={styles.textRight}>{currentTotal}</td>
                        </>
                      ) : (
                        <td className={styles.textRight}>
                          <div className={styles.incrementCost}>Total: {currentTotal}</div>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </main>
      <CustomButton type='close' onClick={() => router.back()}>
        Close
      </CustomButton>
      {isModalOpen && selectedTransaction && (
        <TransactionModal
          transaction={selectedTransaction}
          closeModal={closeModal}
        />
      )}
    </div>
    </AALayout>
  );
};

export default withAuth(TransactionHistoryPage);
