// app/components/LandingPage.tsx
'use client';
import styles from './LandingPage.module.css';
import Image from 'next/image';
import React from 'react';
import Link from 'next/link';
import ArrowRight from '../../public/icons/arrow_right.svg';
import { useUserStore } from '../store/userStore';
import AtmosLogo from '@/public/icons/logo-landing.png';
import Sparkles from './Sparkles';
import LandingLinks from './LandingLinks';
import TourStartComponent from './TourStartComponent';
import { landingPageTourSteps, tourKey } from './tours/LandingPageTour';
import DailyOutlookTeaser from './DailyOutlookTeaser';

const LandingPage: React.FC = () => {
  const user = useUserStore((state) => state.user);
  const showVerify = user ? !user.isEmailVerified : false;

  return (
    <>
      <LandingLinks isEmailVerified={showVerify} />
      <Sparkles />
      <div className={styles.landingBox}>
        <Image src={AtmosLogo} alt="Atmos logo" className={styles.logoCenter} />
        <div className={styles.landingTitleContainer}>
          <div className={styles.landingTitle} id='landingtitle'>
            Atmospheric {<br />} Arcana
            <span className={styles.tm}>TM</span>
          </div>
        </div>

        <p className={styles.landingSubtitle} id='landingsubtitle'>
          A new path to tarot insight
        </p>
        <Link href="/do" style={{ zIndex: 200 }}>
          <div className={styles.enterBtnImg} id='dailyoutlookbutton'>
            <div className={styles.enterBtnContent}>
              <div className={styles.enterBtnSubText}>get your</div>
              <div className={styles.enterBtnTextContainer}>
                <div className={styles.enterBtnText}>
                  Daily Outlook
                </div>
              </div>
              <div className={styles.inlineFlex}>
                <Image
                  src={ArrowRight}
                  alt="Arrow Right"
                  className={styles.arrowIcon}
                />
              </div>
            </div>
          </div>
        </Link>
      </div>
      {user && (
        <>
          <DailyOutlookTeaser />
          <TourStartComponent tourSteps={landingPageTourSteps} tourKey={tourKey} />
        </>
      )}
    </>
  );
};

export default LandingPage;
