// app/components/SignupModal.tsx
'use client';
import { Dialog } from '@radix-ui/themes';
import styles from './styles/SignupModal.module.css';
import SignupLogo from '../../public/layouts/logo-login.svg';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import SignupForm from './SignupForm';
import axios, { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';

interface ErrorDetail {
  msg: string;
  param: string;
}

const SignupModal = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verifyPassword, setVerifyPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [birthdate, setBirthdate] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleSignup = async () => {
    if (password !== verifyPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!acceptTerms) {
      setError('You must accept the terms and conditions');
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/users`, 
        {
          email,
          password,
          firstname: firstName,
          birthdate,
          referralcode: referralCode
        }
      );
      router.push('/');
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        const axiosError = error as AxiosError<{ errors: ErrorDetail[] }>;
        if (axiosError.response && Array.isArray(axiosError.response.data.errors)) {
          const message = axiosError.response.data.errors.map((e: ErrorDetail) => `${e.msg}`).join(', ');
          setError(message || 'An error occurred. Please try again later.');
        } else {
          setError(axiosError.message || 'An error occurred. Please try again later.');
        }
      } else {
        setError('An unexpected error occurred.');
      }
    }
  };

  if (!isClient) {
    return null; // Prevent rendering on the server
  }

  return (
    <div className={styles.modalWrapper}>
      <Dialog.Content className={styles.glassmorphism}>
        <Image src={SignupLogo} alt="Atmos logo" className={styles.modalLogo} />
        <div className={styles.atmosnamearea}>
          <Dialog.Title className="flex flex-col">
            <div className={styles.signuptitle}>
              Atmospheric {<br />} Arcana
              <span className={styles.tm}>TM</span>
            </div>
          </Dialog.Title>
        </div>
        <div className={styles.content}>
          <SignupForm
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            verifyPassword={verifyPassword}
            setVerifyPassword={setVerifyPassword}
            firstName={firstName}
            setFirstName={setFirstName}
            birthdate={birthdate}
            setBirthdate={setBirthdate}
            referralCode={referralCode}
            setReferralCode={setReferralCode}
            acceptTerms={acceptTerms}
            setAcceptTerms={setAcceptTerms}
            onSignup={handleSignup}
            error={error}
          />
        </div>
      </Dialog.Content>
    </div>
  );
};

export default SignupModal;
