// app/myjourney/page.tsx
'use client';

import React from 'react';
import withAuth from '../hooks/withAuth';
import { useRouter } from 'next/navigation';
import AALayout from '../components/AALayout';
import styles from '../components/AALayout.module.css';
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import JourneyItem from '../components/JourneyItem';
import pageStyles from './MyJourneyPage.module.css';
import CustomButton from '../components/CustomButton';
import { ValidateCtaToast } from '../components/ValidateCtaToast';
import { format } from 'date-fns';
import Section from '../components/SectionComponent';

const MyJourneyPage: React.FC = () => {
  const router = useRouter();
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
  const user = useUserStore((state) => state.user);
  let formattedDate;
  try {
    formattedDate = user ? 'Account created: ' + format(new Date(user?.createdAt), "MMMM do, yyyy") : '';
  } catch (error) {
    formattedDate = '';
  }  

  useSessionManagement(checkTokenAndLogout);

  return (
    <AALayout>
      <BreadcrumbComponent location="My Journey" />
      <div className={styles.contentContainer}>
        <div className={styles.content}>
          <h1 className={pageStyles.title}>My Atmospheric Journey</h1>
        </div>
        <div className={pageStyles.mainContainer}>
          <JourneyItem
            imageSrc="/icons/journey-readings.svg"
            title="My Readings"
            description="Access your Tarot Reading history to review past readings and insights."
            url="/reading"
          />
          <JourneyItem
            imageSrc="/icons/journey-analytics.svg"
            title="My Analytics"
            description="See charts and graphs about your journey with Atmospheric Arcana."
            url="/analytics"
          />
          <JourneyItem
            imageSrc="/icons/journey-coins.svg"
            title="Get Coins"
            description="Purchase additional Cloud Coins to use for readings and other features."
            url="/getcoins"
          />
          <JourneyItem
            imageSrc="/icons/journey-transactions.svg"
            title="My Cloud Coin Transactions"
            description="View your Cloud Coin transaction history and keep track of your purchases and spending."
            url="/transactions"
          />
          <JourneyItem
            imageSrc="/icons/membership.png"
            title="Membership"
            description="Update your membership history and purchase options."
            url="/membership"
          />
        </div>
        <div className={pageStyles.mainContainer}>
          {user && (
            <div className={pageStyles.accountInfoContainer}>
              <h3>My Account</h3>
              <p><strong>Email address:</strong><br />{user.email}<br />
              {formattedDate && (
                <span>{formattedDate}<br /></span>
              )}
              <strong>Referral code:</strong><br />
              {user.referralCode}</p>
            </div>
          )}
        </div>
        <CustomButton 
          onClick={() => router.push('/')}
          buttonText = "Close"
          type = 'close'
        />
      </div>
      <ValidateCtaToast showOnLoad={user?.isEmailVerified === false} />
    </AALayout>
  );
};

export default withAuth(MyJourneyPage);
