// app/error/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PubLayout from '../components/PubLayout';
import styles from '../components/AALayout.module.css';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import Image from 'next/image';
import LogoComponent from '../components/statusbar/LogoComponent';
import towerCardImage from '/public/somethingwentwrong.png';
import { useUserStore } from '../store/userStore';
import CustomButton from '../components/CustomButton';

     
const ErrorPage = () => {
  const router = useRouter();
  const [domLoaded, setDomLoaded] = useState(false);
  const logout = useUserStore((state) => state.logout);

  useEffect(() => {
    logout();
    setDomLoaded(true);
  }, [logout]);

  const SomethingWentWrong = () => {
    return (
      <div className={`max-w-3xl mx-auto mt-10 p-6 bg-white bg-opacity-35 shadow-md rounded-lg border border-red-300 flex ${styles['form-container']}`}>
        <div className={`w-1/2 ${styles['image-container']}`}>
          <Image src={towerCardImage} alt="Something went wrong" className="h-full object-cover rounded-l-lg" width={281} style={{height: 'auto'}} priority />
        </div>
        <div className={`w-1/2 pl-6 ${styles['form-content']}`}>
        <p>Like the Tower card in tarot, unexpected changes can shake things up. It seems something didn&apos;t go as planned. Maybe you logged out, or perhaps it&apos;s 
          us needing to fix something behind the scenes.</p>
        <p>If you were attempting to access a specific part of our site, it might have moved or no longer exists. Please use the navigation to find what you were looking 
          for or start again from our homepage.</p>
        <p>Feel free to head back to the home page and continue your exploration of Atmospheric Arcana!</p>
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
      <BreadcrumbComponent location="An Error Occurred" />
      <div className={styles.contentContainer}>
        <div className={styles.content}>
          <h1>Something Went Wrong!</h1>
          <SomethingWentWrong />
        </div>
      </div>
    </PubLayout>
  );
};

export default ErrorPage;
