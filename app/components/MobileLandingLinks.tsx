// app/components/MobileLandingLinks.tsx
import React from 'react';
import TwoCards from '../../public/icons/two_cards_sm.svg';
import GradientButton from './GradientButton';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import styles from './MobileLandingLinks.module.css';

interface LandingLinksProps {
  showVerifyEmail: boolean;
}

const LandingLinks: React.FC<LandingLinksProps> = ({ showVerifyEmail }) => {
  const router = useRouter();

  const renderButton = (text: string, onClick: () => void) => (
    <div className={styles.buttonWrapper}>
      <GradientButton onClick={onClick}>
        <div className={styles.buttonContent}>
          <Image src={TwoCards} alt="Two cards" width={35} height={35} className={styles.buttonImage} />
          <span className={styles.buttonText}>{text}</span>
        </div>
      </GradientButton>
    </div>
  );

  return (
    <div className={styles.linksContainer}>
      {showVerifyEmail && renderButton('Verify Email', () => router.push('/validate'))}
      {renderButton('Tarot Marketplace', () => router.push('/market'))}
      {renderButton('Collective Forecast', () => router.push('/community'))}
      {renderButton('My Tarot Journey', () => router.push('/myjourney'))}
      {renderButton('Explore Tarot', () => router.push('/exploretarot'))}
      {renderButton('Horoscopes and Fun!', () => router.push('/fun'))}
    </div>
  );
};

export default LandingLinks;
