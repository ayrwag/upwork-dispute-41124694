// app/components/TransactionModal.tsx
'use client';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useEffect, useState } from 'react';
import { InformationCircleIcon } from '@heroicons/react/24/solid';
import { CoinTransactionSummary } from '../types';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '../../lib/utils';
import axios from 'axios';
import CustomButton from './CustomButton';
import styles from './TransactionModal.module.css';

const TransactionModal = ({ 
  transaction, 
  closeModal 
}: { 
  transaction: CoinTransactionSummary, 
  closeModal: () => void 
}) => {
  const [readingDetails, setReadingDetails] = useState<any[]>([]);
  const router = useRouter();
  const token = useAuthConfig();

  useEffect(() => {
    if (!token || token === 'invalid token') return;

    const fetchReadingDetails = async () => {
      if (transaction.type === 'Read') {
        try {
          const headers = createAuthHeaders(token);
          const response = await axios.get(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/cointransactions/read/${transaction.id}`, 
            headers
          );
          setReadingDetails(response.data);
        } catch (error) {
          console.error('Error fetching reading details:', error);
          router.push('/error');
        }
      }
    };

    fetchReadingDetails();
  }, [transaction, token, router]);

  const handleLinkClick = (readingId: number) => {
    closeModal();
    router.push(`/reading/${readingId}`);
  };

  return (
    <Transition show={true} as={Fragment}>
      <Dialog as="div" className={styles.modalOverlay} onClose={closeModal}>
        <Dialog.Panel className={styles.modalContainer}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <div className={styles.iconContainer}>
                <InformationCircleIcon className={styles.icon} aria-hidden="true" />
              </div>
              <div className={styles.modalBody}>
                <h3 className={styles.modalTitle}>Transaction Details</h3>
                <div>
                  {transaction.type === 'Read' ? (
                    <div>
                      {readingDetails.length > 0 ? (
                        <div className={styles.detailsText}>
                          <p>Reading Details:</p>
                          <ul className={styles.detailsList}>
                            {readingDetails.map((detail) => (
                              <li key={`${detail.id}-${detail.timestamp}`}>
                                {detail.description} - {Math.abs(detail.amount)} Cloud Coin
                                {Math.abs(detail.amount) > 1 ? 's' : ''}
                              </li>
                            ))}
                          </ul>
                          <button
                            type="button"
                            className={styles.viewLink}
                            onClick={() => handleLinkClick(transaction.id)}
                          >
                            View Full Reading
                          </button>
                        </div>
                      ) : (
                        <p className={styles.detailsText}>Loading reading details...</p>
                      )}
                    </div>
                  ) : (
                    <p className={styles.detailsText}>{transaction.description}</p>
                  )}
                  <p className={styles.detailsText}>
                    Amount: {Math.abs(transaction.amount)} Cloud Coin
                    {Math.abs(transaction.amount) > 1 ? 's' : ''}
                  </p>
                  <p className={styles.detailsText}>
                    Date: {format(new Date(transaction.timestamp), 'MM-dd-yyyy hh:mm a')}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.modalFooter}>
            <CustomButton type='action' onClick={closeModal}>
              Close
            </CustomButton>
          </div>
        </Dialog.Panel>
      </Dialog>
    </Transition>
  );
};

export default TransactionModal;
