// app/sunset/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PubLayout from '../components/PubLayout';
import styles from '../components/AALayout.module.css';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import Image from 'next/image';
import LogoComponent from '../components/statusbar/LogoComponent';
import sunsetImage from '/public/sunset.png';
import { useUserStore } from '../store/userStore';
import CustomButton from '../components/CustomButton';
import LoginOrSignup from '../components/LoginOrSignup';

const SunsetPage = () => {
  const router = useRouter();
  const [domLoaded, setDomLoaded] = useState(false);
  const logout = useUserStore((state) => state.logout);

  useEffect(() => {
    logout();
    setDomLoaded(true);
  }, [logout]);

  const PeacefulLogout = () => {
    return (
      <div className={`max-w-3xl mx-auto mt-10 p-6 bg-white bg-opacity-35 shadow-md rounded-lg border border-blue-300 flex ${styles['form-container']}`}>
        <div className={`w-1/2 ${styles['image-container']}`}>
          <Image src={sunsetImage} alt="Logged out" className="h-full object-cover rounded-l-lg" width={281} style={{ height: 'auto' }} priority />
        </div>
        <div className={`w-1/2 pl-6 ${styles['form-content']}`}>
          <p>Thank you for visiting Atmospheric Arcana. You have successfully logged out.</p>
          <p>We hope to see you again soon. Feel free to return whenever you&apos;re ready for another tarot reading.</p>
          <p>Meanwhile, enjoy the calm and serenity that follows every sunset. Peace and clarity await you.</p>
          <CustomButton type='action' onClick={() => router.push('/')}>
            Go Home
          </CustomButton>
        </div>
      </div>
    );
  }

  if (!domLoaded) {
    return null;
  }

  return (
    <PubLayout>
      <div className={styles.statusbar}>
        <LogoComponent />
      </div>
      <div 
        className="flex fixed text-white items-center" 
        style={{ right: 35, top: 24, zIndex: 20 }}
        >
        <LoginOrSignup />
      </div>
      <BreadcrumbComponent location="Logout" />
      <div className={styles.contentContainer}>
        <div className={styles.content}>
          <h1>You are logged out</h1>
          <PeacefulLogout />
        </div>
      </div>
    </PubLayout>
  );
};

export default SunsetPage;
