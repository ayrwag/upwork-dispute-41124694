// app/changeemail/[token]/page.tsx
'use client';
import React, { useState, ChangeEvent, FormEvent, useEffect } from 'react';
import { useParams } from 'next/navigation';
import axios from 'axios';
import styles from '../../components/AALayout.module.css';
import { BreadcrumbComponent } from '../../components/BreadcrumbComponent';
import PubLayout from '../../components/PubLayout';
import LogoComponent from '../../components/statusbar/LogoComponent';
import LoginOrSignup from '../../components/LoginOrSignup';
import Section from '../../components/SectionComponent';
import CustomButton from '../../components/CustomButton';
import { createAuthHeaders } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const ChangeEmail: React.FC = () => {
  const params = useParams();
  const token = params.token as string;
  const [email, setEmail] = useState<string>('');
  const [confirmEmail, setConfirmEmail] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [infoMessage, setInfoMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();

  const handleChangeEmail = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email !== confirmEmail) {
      setErrorMessage('Emails do not match. Please try again.');
      return;
    }

    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/changeemail/${token}`, { email });
      setInfoMessage("Let's log in with your new email.");
    } catch (error) {
      console.error('Email change failed:', error);
      setErrorMessage('Email change failed. Please try again. If you continue to have difficulties, please contact support@atmostarot.com.');
      setInfoMessage('');
    }
  };

  const handleClick = async () => {
    try {
      const headers = createAuthHeaders(token);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/changeemail/${token}`,
        { email },
        headers
      );
    } catch (error) {
      console.error(error);
      setErrorMessage('The request to send a change-email verification could not be completed. Please try again later or contact support if the issue persists.');
    }
  };

  useEffect(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    setErrorMessage('');
  }, [email, confirmEmail]);

  return (
    <PubLayout>
      <BreadcrumbComponent location="Change Email" />
      <div className={styles.statusbar}>
        <LogoComponent />
      </div>
      <div className={styles.loginSignup}>
        <LoginOrSignup />
      </div>
      <div className={styles.contentContainer}>
        <div className={styles.content}>
          {isLoading ? (
            <div>Loading...</div>
          ) : (
            <>
              <h1>Change Email</h1>
              <form onSubmit={handleChangeEmail}>
                <Section
                  title={infoMessage ? "Success!" : "Enter your new email"}
                  imgSrc="/explore/aalogowithclouds.png"
                  imgAlt="logo"
                  backgroundColor="#f0f0f0"
                  backgroundOpacity={0.3}
                  spacingBelow="none"
                  roundedCorners="both"
                >
                  {!infoMessage && (
                    <>
                      <div className={styles.inputField}>
                        <label htmlFor="email">New Email:</label>
                        <input
                          type="text"
                          id="email"
                          value={email}
                          autoComplete="new-email"
                          minLength={6}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                      <div className={styles.inputField}>
                        <label htmlFor="confirmEmail">Confirm New Email:</label>
                        <input
                          type="text"
                          id="confirmEmail"
                          value={confirmEmail}
                          autoComplete="new-email"
                          minLength={6}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => setConfirmEmail(e.target.value)}
                          required
                        />
                      </div>
                      {errorMessage && (
                        <div className={styles.errortext}>
                          <p>{errorMessage}</p>
                        </div>
                      )}
                    </>
                  )}
                  {infoMessage && <p className={styles.infotext}>{infoMessage}</p>}
                  {infoMessage ? (
                    <div className={styles.loginButtonContainer}>
                      <CustomButton type='action' onClick={() => router.push('/')} >Return home</CustomButton>
                    </div>
                  ) : (
                    <CustomButton type="submit">Change Email</CustomButton>
                  )}
                </Section>
              </form>
            </>
          )}
          <Section
            title="Need Help?"
            imgSrc="/landing/support.png"
            imgAlt="Need Help"
            backgroundColor="#f0f0f0"
            backgroundOpacity={0.2}
            spacingBelow="wide"
            roundedCorners="both"
          >
            <p>
              If you continue to experience issues, please reach out to our support team at support@atmostarot.com.
            </p>
            <p>You can restart the process to change your email by clicking the button below.</p>
            <button
              className={styles.button}
              type="button"
              onClick={handleClick}
            >
              Change email
            </button>
          </Section>
        </div>
      </div>
      <CustomButton type='close' onClick={() => { window.location.href = '/'; }}>Close</CustomButton>
    </PubLayout>
  );
};

export default ChangeEmail;
