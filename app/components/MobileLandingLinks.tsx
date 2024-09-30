// app/components/MobileLandingLinks.tsx
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import styles from './LandingLinks.module.css';
import TwoCards from '../../public/icons/two_cards_sm.svg';
import CustomButton from './CustomButton';
import { useRouter } from 'next/navigation';

interface LandingLinksProps {
    showVerifyEmail: boolean;
}

const LandingLinks: React.FC<LandingLinksProps> = ({ showVerifyEmail }) => {
    const router = useRouter();

    return (
        <div>
          {showVerifyEmail && (
            <CustomButton 
              iconSrc={TwoCards} 
              buttonText='Verify Email' 
              onClick={() => router.push('/validate')} 
              overrideStyles={{
                background: 'var(--primary-dark)',
                color: 'var(--white)',
                fontSize: '1.2rem', 
                width: '85%', 
                height: '2.9rem', 
                marginBottom: '0.7rem'
              }} 
            />
          )}
          <CustomButton 
            iconSrc={TwoCards} 
            buttonText='Tarot Marketplace' 
            onClick={() => router.push('/market')} 
            overrideStyles={{
              background: 'var(--primary-color)',
              color: 'var(--white)',
              fontSize: '1.2rem', 
              width: '85%', 
              height: '2.9rem', 
              marginBottom: '0.7rem'
            }} 
          />
          <CustomButton 
            iconSrc={TwoCards} 
            buttonText='Collective Forecast' 
            onClick={() => router.push('/community')} 
            overrideStyles={{
              background: 'var(--menu-blue)',
              color: 'var(--white)',
              fontSize: '1.2rem', 
              width: '85%', 
              height: '2.9rem', 
              marginBottom: '0.7rem'
            }} 
          />
          <CustomButton 
            iconSrc={TwoCards} 
            buttonText='My Tarot Journey' 
            onClick={() => router.push('/myjourney')} 
            overrideStyles={{
              background: 'var(--accent-color-blue)',
              color: 'var(--white)',
              fontSize: '1.2rem', 
              width: '85%', 
              height: '2.9rem', 
              marginBottom: '0.7rem'
            }} 
          />
          <CustomButton 
            iconSrc={TwoCards} 
            buttonText='Explore Tarot' 
            onClick={() => router.push('/exploretarot')} 
            overrideStyles={{
              background: 'var(--light-gradient-start)',
              color: 'var(--black)',
              fontSize: '1.2rem', 
              width: '85%', 
              height: '2.9rem', 
              marginBottom: '0.7rem'
            }} 
          />
          <CustomButton 
            iconSrc={TwoCards} 
            buttonText='Fun! Quizzes!' 
            onClick={() => router.push('/fun')} 
            overrideStyles={{
              background: 'var(--light-gradient-end)',
              color: 'var(--black)',
              fontSize: '1.2rem', 
              width: '85%', 
              height: '2.9rem', 
              marginBottom: '0.7rem'
            }} 
          />
        </div>
    );
};

export default LandingLinks;
