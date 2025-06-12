// app/resetpwd/[token]/page.tsx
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
import ForgotPasswordButton from '@/app/components/ForgotPwdButton';
import { useRouter } from 'next/navigation';

const ResetPassword: React.FC = () => {
  const params = useParams();
  const token = params.token as string;
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [infoMessage, setInfoMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();

  const handleResetPassword = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match. Please try again.');
      return;
    }

    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/resetpwd/${token}`, { password });
      setInfoMessage("Let's log in with your new password.");
    } catch (error) {
      console.error('Password reset failed:', error);
      setErrorMessage('Password reset failed. Please try again. If you continue to have difficulties, please contact support@atmostarot.com.');
      setInfoMessage('');
    }
  };

  useEffect(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    setErrorMessage('');
  }, [password, confirmPassword]);

  return (
    <PubLayout>
      <BreadcrumbComponent location="Reset Password" />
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
              <h1>Reset Password</h1>
              <form onSubmit={handleResetPassword}>
                <Section
                  title={infoMessage ? "Success!" : "Enter your new password"}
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
                        <label htmlFor="password">New Password:</label>
                        <input
                          type="password"
                          id="password"
                          value={password}
                          autoComplete="new-password"
                          minLength={6}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                          required
                        />
                      </div>
                      <div className={styles.inputField}>
                        <label htmlFor="confirmPassword">Confirm Password:</label>
                        <input
                          type="password"
                          id="confirmPassword"
                          value={confirmPassword}
                          autoComplete="new-password"
                          minLength={6}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => setConfirmPassword(e.target.value)}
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
                    <CustomButton type="submit">Reset Password</CustomButton>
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
            <p>You can restart the password reset process by clicking the button below.</p>
            <ForgotPasswordButton />
          </Section>
        </div>
      </div>
      <CustomButton type='close' onClick={() => { window.location.href = '/'; }}>Close</CustomButton>
    </PubLayout>
  );
};

export default ResetPassword;
