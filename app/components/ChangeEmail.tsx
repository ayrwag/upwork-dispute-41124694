// app/components/ChangePersonalInfo.tsx
'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthConfig } from '@/app/hooks/useAuthConfig';
import { createAuthHeaders } from '@/lib/utils';
import styles from './ChangePersonalInfo.module.css';

interface ChangeEmailProps {
  success: string | null | undefined;
  setSuccess: (value: string | null) => void;
  error: string | null | undefined;
  setError: (value: string) => void;
  validChangeEmailToken: boolean;
}

const ChangeEmail: React.FC<ChangeEmailProps> = ({
  success,
  setSuccess,
  error,
  setError,
  validChangeEmailToken
}) => {
  const [changeEmailTkn, setChangeEmailTkn] = useState<boolean>(validChangeEmailToken);
  const [email, setEmail] = useState<string>('');
  const token = useAuthConfig();

  const handleClick = async () => {
    try {
      const headers = createAuthHeaders(token);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/requestemailchange`,
        { email },
        headers
      );
      setSuccess('Sent!');
      setChangeEmailTkn(true);

      setTimeout(() => {
        setSuccess(null);
      }, 1800);
    } catch (error) {
      console.error(error);
      setError('The request to send a change-email verification could not be completed. Please try again later or contact support if the issue persists.');
    }
  };

  useEffect(() => {
    const storedEmail = JSON.parse(sessionStorage.getItem('user-storage')!).state.user.email;
    setEmail(storedEmail);
  }, []);

  return (
    <div className={styles.form}>
      {!(validChangeEmailToken || changeEmailTkn) ? (
        <>
          <p className={styles.description}>For security reasons, you&apos;ll need to verify your identity before changing your email address.</p>
          <p className={styles.description}>Click the link below to start the verification process. Then, check your inbox for a confirmation email and follow the instructions provided to complete the change.</p>
          <button
            className={styles.button}
            type="button"
            onClick={handleClick}
          >
            Click here to begin this process.
          </button>
          {error && <p className={styles.error}>{error}</p>}
          {success && <p className={styles.success}>{success}</p>}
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
