import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import cardImg from '../../public/icons/two_cards.png';
import styles from './LandingLinks.module.css';

interface LandingLinksProps {
    isEmailVerified: boolean;
}

const LandingLinks: React.FC<LandingLinksProps> = ({ isEmailVerified }) => {

    return (
        <div>
          <Link href='/market' className={styles.marketLink} id='tomarket'>
            <div style={{width: '93%'}}>
              <Image src={cardImg} alt='Tarot Reading Market' className={styles.cardImg} />
            </div>
            <span className={styles.cardText}>
              Tarot Reading Market
            </span>
          </Link>
          <Link href='/fun' className={styles.funLink} id='tofun'>
            <div style={{width: '93%'}}>
              <Image src={cardImg} alt='Horoscopes! Quizzes! Fun!' className={styles.cardImg} />
            </div>
            <span className={styles.cardText}>
              Horoscopes! Quizzes! Fun!
            </span>
          </Link>
          <Link href='/exploretarot' className={styles.exploreLink} id='toexplore'>
            <div style={{width: '93%'}}>
              <Image src={cardImg} alt='Explore Tarot' className={styles.cardImg} />
            </div>
            <span className={styles.cardText}>
              Explore Tarot
            </span>
          </Link>
          <Link href='/community' className={styles.communityLink} id='tocommunity'>
            <div style={{width: '93%'}}>
              <Image src={cardImg} alt='The Collective Forecast Center' className={styles.cardImg} />
            </div>
            <span className={styles.cardText}>
              The Collective Forecast Center
            </span>
          </Link>
          <Link href='/myjourney' className={styles.journeyLink} id='tojourney'>
            <div style={{width: '93%'}}>
              <Image src={cardImg} alt='My Tarot Journey' className={styles.cardImg} />
            </div>
            <span className={styles.cardText}>
              My Tarot Journey
            </span>
          </Link>
          {isEmailVerified && (
            <Link href='/validate' className={styles.validateLink}>
              <div style={{width: '93%'}}>
                <Image src={cardImg} alt='Verify Email' className={styles.cardImg} />
              </div>
              <span className={styles.cardText}>
                Verify Email
              </span>
            </Link>
          )}
        </div>
    );
};

export default LandingLinks;
