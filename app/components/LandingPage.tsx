'use client';
import './styles/landing.css';
import Image from 'next/image';
import React from 'react';
import Link from 'next/link';
import ArrowRight from '../../public/icons/arrow_right.svg';
import { useUserStore } from '../store/userStore';
import PubLayout from './PubLayout';
import AtmosLogo from '@/public/icons/logo-landing.png';
import TopStatusBar from './TopStatusBar';
import LoginOrSignup from './LoginOrSignup';
import CloudBanner from './CloudBanner';
import Sparkles from './Sparkles';
import LandingLinks from './LandingLinks';
import TourStartComponent from './TourStartComponent';
import { landingPageTourSteps, tourKey } from './tours/LandingPageTour';

const LandingPage: React.FC = () => {
  const user = useUserStore((state) => state.user);
  const showVerify = user ? !user.isEmailVerified : false;

  return (
    <PubLayout>
      <CloudBanner />
      <div
        className="flex fixed text-white items-center"
        style={{ right: 35, top: 24, zIndex: 200 }}
      >
        {user ? <TopStatusBar /> : <LoginOrSignup />}
      </div>

      <LandingLinks isEmailVerified={showVerify} />
      <Sparkles />
      <div className="landing-box">
        <Image src={AtmosLogo} alt="Atmos logo" className="logo-center" />
        <div className="flex">
          <div className="landing-title text-primary">
            Atmospheric {<br />} Arcana
            <span className="tm">TM</span>
          </div>
        </div>

        <p className="landing-subtitle text-primary noto-reg">
          A new path to tarot insight
        </p>
        <Link href="/do" style={{ zIndex: 200 }}>
          <div
            className="enter-btn-img"
            style={{ boxShadow: '0 8px 8px 0px rgba(0,0,0,0.25)', display: 'inline-block' }}
          >
            <div className="flex enter-btn-content">
              <div className="enter-btn-sub-text noto-reg">get your</div>
              <div className="flex items-center" style={{ flex: '1', justifyContent: 'center' }}>
                <div
                  className="enter-btn-text noto-reg"
                  style={{ fontFamily: 'NotoSans-Regular' }}
                >
                  Daily Outlook
                </div>
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center' }}>
                <Image
                  src={ArrowRight}
                  alt="Arrow Right"
                  className="arrow-icon"
                />
              </div>
            </div>
          </div>
        </Link>
      </div>
      {user && (
        <TourStartComponent tourSteps={landingPageTourSteps} tourKey={tourKey} />
      )}
    </PubLayout>
  );
};

export default LandingPage;
