// app/components/MobileLandingLinks.tsx
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import styles from './LandingLinks.module.css';
import TwoCards from '../../public/icons/two_cards_sm.svg';

interface LandingLinksProps {
    showVerifyEmail: boolean;
}

const LandingLinks: React.FC<LandingLinksProps> = ({ showVerifyEmail }) => {

    return (
        <div>
          {showVerifyEmail && (
            <Link href='/validate' className={styles.mobileLink}>
                <Image src={TwoCards} alt='Verify Email' width={22} height={22} />
                <p>Verify Email</p>
            </Link>
          )}
          <Link href='/market' className={styles.mobileLink} id='tomarket'>
              <Image src={TwoCards} alt='Tarot Marketplace' width={22} height={22} />
                <p>
                Tarot Marketplace
                </p>
          </Link>
          <Link href='/community' className={styles.mobileLink} id='tocommunity'>
              <Image src={TwoCards} alt='Collective Forecast' width={22} height={22} />
                <p>
                Collective Forecast
                </p>
          </Link>
          <Link href='/myjourney' className={styles.mobileLink} id='tojourney'>
              <Image src={TwoCards} alt='My Tarot Journey' width={22} height={22} />
                <p>
                My Tarot Journey
                </p>
          </Link>
          <Link href='/exploretarot' className={styles.mobileLink} id='toexplore'>
              <Image src={TwoCards} alt='Explore Tarot' width={22} height={22} />
                <p>
                Explore Tarot
                </p>
          </Link>
          <Link href='/fun' className={styles.mobileLink} id='tofun'>
              <Image src={TwoCards} alt='Fun! Quizzes!' width={22} height={22} />
                <p>
                Fun! Quizzes!
                </p>
          </Link>
        </div>
    );
};

export default LandingLinks;
