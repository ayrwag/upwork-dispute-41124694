'use client';

// components/AtmosphericArcanaNav.js
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import styles from './AtmosphericArcanaNav.module.css';
import logo from '/public/logo.png';
import { useUserStore } from '../store/userStore';
import LogoutLink from './LogoutLink';

const AtmosphericArcanaNav = () => {
  const user = useUserStore((state) => state.user);

  return (
    <div className={styles.container}>
      <div className={styles.overlay}>
        <div className={styles.logoContainer}>
          <Link href="/myjourney">
            <Image src={logo.src} alt="Atmospheric Arcana Logo" width={440} height={422} />
          </Link>
        </div>
        <nav className={styles.navigation}>
          <Link href="/newreading" className={styles.newreadinglink}>New Reading</Link>
          <Link href="/exploretarot" className={styles.exploretarotlink}>Explore<br />Tarot</Link>
          <Link href="/fun" className={styles.funlink}>Fun!<br />Quizzes!<br />Slots!</Link>
          <Link href="/myjourney" className={styles.myjourneylink}>My<br />Atmospheric<br />Journey</Link>
          <Link href="/community" className={styles.communitylink}>The Collective<br />Community<br />Center</Link>
          <Link href="/tour" className={styles.tourlink}>Site Tour</Link>
          {user && <LogoutLink className={styles.logoutlink} /> }
          { !user && (
            <Link href="/login" className={styles.loginlink}>Log In</Link>
          )}
        </nav>
        <nav className={styles.dailyoutlook}>
          <Link href="/do" className={styles.dailyoutlooklink}>Daily<br />Outlook</Link>
        </nav>
      </div>
    </div>
  );
};

export default AtmosphericArcanaNav;
