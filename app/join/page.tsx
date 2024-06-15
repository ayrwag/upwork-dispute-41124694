// app/join/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import axios, { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import PubLayout from '../components/PubLayout';
import styles from '../components/AALayout.module.css';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import LogoComponent from '../components/statusbar/LogoComponent';
import SignupForm from '../components/SignupForm';

interface ErrorDetail {
  msg: string;
  param: string;
}

const SignupPage: React.FC = () => {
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
    <PubLayout>
      <div className={styles.statusbar}>
        <LogoComponent />
      </div>
      <BreadcrumbComponent location="Join" />
      <div className={styles.contentContainer}>
        <div className={styles.content}>
          <h1>Sign Up</h1>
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
      </div>
    </PubLayout>
  );
};

export default SignupPage;
