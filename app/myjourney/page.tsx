// app/myjourney/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios, { AxiosRequestConfig } from 'axios';
import styles from '../components/AALayout.module.css';
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import JourneyItem from '../components/JourneyItem';
import pageStyles from './MyJourneyPage.module.css';
import CustomButton from '../components/CustomButton';
import { ValidateCtaToast } from '../components/ValidateCtaToast';
import { format } from 'date-fns';
import CreateAccountButton from '../components/CreateAccountButton';
import PubLayout from '../components/PubLayout';
import TopStatusBar from '../components/TopStatusBar';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';
import SaveBirthdate from '../components/SaveBirthdate';
import SunSign from '../components/SunSign';
import { useAuthConfig } from '@/app/hooks/useAuthConfig';
import { createAuthHeaders } from '@/lib/utils';

const MyJourneyPage: React.FC = () => {
  const router = useRouter();
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
  const user = useUserStore((state) => state.user);
  const token = useAuthConfig();
  
  const [sunSign, setSunSign] = useState<string | null>(null);
  const [hasBirthdate, setHasBirthdate] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  let formattedDate;
  try {
    formattedDate = user ? 'Account created: ' + format(new Date(user?.createdAt), "MMMM do, yyyy") : '';
  } catch (error) {
    formattedDate = '';
  }  

  useSessionManagement(checkTokenAndLogout);

  useEffect(() => {
    const fetchSettings = async (headers: AxiosRequestConfig) => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/users/settings/`,
          headers
        );
        console.log(response.data);
        setSunSign(response.data.user.sunsign);
        setHasBirthdate(response.data.user.hasbirthdate);
      } catch {
        setError('Failed to load settings. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    if (token && token !== 'invalid token') {
      const headers = createAuthHeaders(token);
      fetchSettings(headers);
    }
  }, [token]);

  const handleBirthdateSubmit = async (sunsign: string, hasbirthdate: boolean) => {
    setHasBirthdate(hasbirthdate);
    setSunSign(sunsign);
  };

  return (
    <PubLayout>
      <BreadcrumbComponent location="My Journey" />
      {user ? (
        <TopStatusBar />
      ) : (
        <>
          <div className={styles.statusbar}>
            <LogoComponent />
          </div>
          <div className={styles.loginSignup}>
            <LoginOrSignup />
          </div>
        </>
      )}
      <div className={styles.contentContainer}>
        <div className={styles.content}>
          <h1 className={pageStyles.title}>My Atmospheric Journey</h1>
        </div>
        <div className={styles.description}>
          <p>Explore your Tarot journey in depth—review past readings, analyze your insights with dynamic charts, purchase additional Cloud Coins, or manage your
            transactions and membership. Everything you need is right here!</p>
        </div>
        {!user && (
          <div className={styles.description}>
            <p>Join us to access all these features and more!</p>
          </div>
        )}
        {!user && (
          <div className={styles.centerMe}>
            <CreateAccountButton />
          </div>
        )}
        <div className={pageStyles.mainContainer}>
          <JourneyItem
            imageSrc="/icons/journey-readings.svg"
            title="My Readings"
            description="Access your Tarot Reading history to review past readings and insights."
            url={user ? '/reading' : '' }
          />
          <JourneyItem
            imageSrc="/icons/journey-analytics.svg"
            title="My Analytics"
            description="See charts and graphs about your journey with Atmospheric Arcana."
            url={user ? '/analytics' : '' }
          />
          <JourneyItem
            imageSrc="/icons/journey-coins.svg"
            title="Get Coins"
            description="Purchase additional Cloud Coins to use for readings and other features."
            url={user ? '/getcoins' : '' }
          />
          <JourneyItem
            imageSrc="/icons/journey-transactions.svg"
            title="My Cloud Coin Transactions"
            description="View your Cloud Coin transaction history and keep track of your purchases and spending."
            url={user ? '/transactions' : '' }
          />
          <JourneyItem
            imageSrc="/icons/membership.png"
            title="Membership"
            description="Update your membership history and purchase options."
            url={user ? '/membership' : '' }
          />
        </div>
        <div className={pageStyles.mainContainer}>
          <div className={pageStyles.accountInfoContainer}>
            <h3>My Account</h3>
            {user ? (
              <>
                <div className={pageStyles.infoRow}>
                  <strong>Email address:</strong>
                  <span>{user.email}</span>
                </div>
                {formattedDate && (
                  <div className={pageStyles.infoRow}>
                    <strong>Account created:</strong>
                    <span>{formattedDate}</span>
                  </div>
                )}
                <div className={pageStyles.infoRow}>
                  <strong>Referral code:</strong>
                  <span>{user.referralCode}</span>
                </div>

                <div className={pageStyles.infoRow}>
                  <h3>Your Sun Sign</h3>
                  {isLoading ? (
                    <p>Loading...</p>
                  ) : !hasBirthdate ? (
                    <SaveBirthdate onBirthdateSaved={handleBirthdateSubmit} initialSunSign={sunSign} />
                  ) : (
                    <p>✔️ You have entered your birthdate.</p>
                  )}
                  {sunSign && hasBirthdate && <SunSign sunSign={sunSign} />}
                </div>
              </>
            ) : (
              <>
                <div className={styles.centerMe}>
                  <p>To make the most of the features available, create your account today!</p>
                </div>
                <div className={styles.centerMe}>
                  <CreateAccountButton />
                </div>
              </>
            )}
          </div>
        </div>
        <CustomButton 
          onClick={() => router.push('/')}
          buttonText = "Close"
          type = 'close'
        />
      </div>
      <ValidateCtaToast showOnLoad={user?.isEmailVerified === false} />
    </PubLayout>
  );
};

export default MyJourneyPage;
