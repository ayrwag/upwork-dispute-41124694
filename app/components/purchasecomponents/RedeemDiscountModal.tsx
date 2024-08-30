'use client';
import React, { useState } from 'react';
import { Dialog } from '@radix-ui/themes';
import styles from './RedeemDiscountModal.module.css';
import axios from 'axios';
import CustomButton from '../CustomButton';
import { createAuthHeaders } from '@/lib/utils';
import { useAuthConfig } from '@/app/hooks/useAuthConfig';

const RedeemDiscountModal: React.FC = () => {
  const [discountCode, setDiscountCode] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const token = useAuthConfig();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccessful, setIsSuccessful] = useState(false);

  const handleRedeem = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const headers = createAuthHeaders(token);
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/discounts`,
        { discountcode: discountCode },
        headers
      );
      setMessage('Success!');
      setIsError(false);
      setIsSuccessful(true);
      setTimeout(() => {
        location.reload();
      }, 1100);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setMessage('Failed to apply discount code. ' + error.response?.data?.message);
      } else {
        setMessage('Failed to apply discount code.');
      }
      setIsSubmitting(false);
      setIsError(true);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDiscountCode(e.target.value);
    if (isError) {
      setMessage('');
      setIsError(false);
    }
  };

  return (
    <div className={styles.modalContainer}>
      <Dialog.Root>
        <Dialog.Trigger id="redeem-discount-modal">
          <CustomButton type='submit'>Redeem Discount Code</CustomButton>
        </Dialog.Trigger>
        <Dialog.Content className={styles.modalContent}>
          <div className={styles.modalBody}>
            <form onSubmit={handleRedeem}>
            <h2 className={styles.modalTitle}>Redeem Your Discount Code</h2>
              <input
                type="text"
                placeholder="Enter discount code"
                value={discountCode}
                onChange={handleInputChange}
                className={styles.input}
                required
              />
              {!isSuccessful && (
                <CustomButton type='submit'>
                  {isSubmitting ? 'Redeeming...' : 'Redeem' }
                </CustomButton>
              )}
              {message && (
                <p className={isError ? styles.errorMessage : styles.successMessage}>{message}</p>
              )}
            </form>
          </div>
        </Dialog.Content>
      </Dialog.Root>
    </div>
  );
};

export default RedeemDiscountModal;
