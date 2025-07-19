// app/components/ChangePersonalInfo.tsx
'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthConfig } from '@/app/hooks/useAuthConfig';
import { createAuthHeaders } from '@/lib/utils';
import { useUserStore } from '../store/userStore';
import styles from './ChangePersonalInfo.module.css';

interface ChangeEmailProps {
  validChangeEmailToken: boolean;
}

const ChangeEmail: React.FC<ChangeEmailProps> = ({
  validChangeEmailToken
}) => {
  const user = useUserStore((state) => state.user);
  const [changeEmailTkn, setChangeEmailTkn] = useState<boolean>(validChangeEmailToken);
  const [email, setEmail] = useState<string>('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [emailSuccess, setEmailSuccess] = useState<string | null>(null);
  const token = useAuthConfig();

  const handleClick = async () => {
    try {
      const headers = createAuthHeaders(token);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/requestemailchange`,
        { email },
        headers
      );
      setEmailSuccess('Sent!');
      setChangeEmailTkn(true);

      setTimeout(() => {
        setEmailSuccess(null);
      }, 1800);
    } catch (error) {
      console.error(error);
      setEmailError('The request to send a change-email verification could not be completed. Please try again later or contact support if the issue persists.');
    }
  };

  useEffect(() => {
    const userStorage = sessionStorage.getItem('user-storage');
    if (userStorage) {
      const parsed = JSON.parse(userStorage);
      const email = parsed?.state?.user?.email;
      if (email) {
        setEmail(email);
      }
    }
  }, []);

  return (
    <div className={styles.form}>
      <div className={styles.currentEmailSection}>
        <label className={styles.label}>Current Email Address</label>
        <div className={styles.currentEmailDisplay}>
          {user?.email || 'Loading...'}
        </div>
        <p className={styles.description}>For security reasons, you&apos;ll need to verify your identity before changing your email address.</p>
    </div>
      
      {!(validChangeEmailToken || changeEmailTkn) ? (
        <>
          <p className={styles.description}>Click the link below to start the verification process. Then, check your inbox for a confirmation email and follow the instructions provided to complete the change.</p>
          <div className={styles.buttonWrapper}>
            <button
              className={styles.button}
              type="button"
              onClick={handleClick}
            >
              Change Email
            </button>
          </div>
          {emailError && <p className={styles.error}>{emailError}</p>}
          {emailSuccess && <p className={styles.success}>{emailSuccess}</p>}
        </>
      ) : (
        <>
          <p className={styles.description}>Verification email sent!</p>
          <p className={styles.description}>Please check your inbox. If you don&apos;t receive the email within 10 minutes, contact us at <a href="mailto:support@atmostarot.com">support@atmostarot.com</a> for assistance.</p>
        </>
      )}

    </div>
  );
};

export default ChangeEmail;
