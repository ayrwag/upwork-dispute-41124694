// app/components/MobileLandingPage.tsx
'use client';
import styles from './LandingPage.module.css';
import Image from 'next/image';
import React from 'react';
import Link from 'next/link';
import ArrowRight from '../../public/icons/arrow_right.svg';
import { useUserStore } from '../store/userStore';
import AtmosLogo from '@/public/icons/logo-landing.png';
import MobileLandingLinks from './MobileLandingLinks';

const MobileLandingPage: React.FC = () => {
  const user = useUserStore((state) => state.user);
  const showVerify = user ? !user.isEmailVerified : false;

  return (
    <>
      <div className={styles.landingBox}>
        <Image src={AtmosLogo} alt="Atmos logo" className={styles.mobileLogo} />
        <div className={styles.landingTitleContainer}>
          <div className={styles.mobileTitle} id='landingtitle'>
            Atmospheric {<br />} Arcana
          </div>
        </div>

        <p className={styles.mobileSubtitle} id='mobileSubtitle'>
          A new path to tarot insight
        </p>
        <p className={styles.mobileSubtitle} id='mobileSubtitle'>
          We&apos;re excited to bring you a fantastic mobile experience soon! For now, we recommend a larger screen to enjoy our full features.
        </p>
        <Link href="/do" style={{ zIndex: 200 }}>
          <div className={styles.mobileEnterBtnImg} id='dailyoutlookbutton'>
            <div className={styles.mobileEnterBtnContent}>
              <div className={styles.mobileEnterBtnSubText}>get your</div>
              <div className={styles.mobileEnterBtnTextContainer}>
                <div className={styles.mobileEnterBtnText}>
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
        <MobileLandingLinks showVerifyEmail={showVerify} />
      </div>
    </>
  );
};

export default MobileLandingPage;
