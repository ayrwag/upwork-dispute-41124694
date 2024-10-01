// app/components/readingcomponents/DailyOutlookDescription.tsx
import React, { ReactNode } from 'react';
import Link from 'next/link';
import styles from './DailyOutlookFormMobile.module.css';

interface DailyOutlookDescriptionProps {
  isMember: boolean;
  coins: number;
  children?: ReactNode;
}

const DailyOutlookDescription: React.FC<DailyOutlookDescriptionProps> = ({ isMember, coins, children }) => {
  return (
    <div className={styles.description}>
      <p>
        Embark on a journey of insight with your daily guide to wisdom and encouragement. 
        Every day holds a unique potential for growth, understanding, and inspiration. 
      </p>
      <p className={styles.tourLinkText}>
        Before you get started, <Link className={styles.tourLink} href="/readingtour">click here to take a tour of the reading interface.</Link>
      </p>
      
      {children}
      
      <p>
        Here, amidst the ever-changing skies of life, we offer you a beacon of light — 
        a momentary pause to reflect, recharge, and realign with your inner compass. 
        Let the Daily Outlook be your personal guide through the mysteries and marvels 
        that each new day brings.
      </p>
      {isMember ? (
        <p>
          As a valued member, you receive <strong>1 free card and its interpretation daily</strong>. 
          Feeling curious for more insight? Expand your daily reading to <strong>3 cards at no extra cost</strong>. 
          For those seeking comprehensive guidance, you have the option to use coins to explore a full spread of up to <strong>7 cards</strong>.
        </p>
      ) : (
        <p>
          Welcome to your daily dose of insight. Each day, you are invited to receive <strong>1 free card and its interpretation</strong>. 
          Intrigued by what you find? Use coins to expand your reading up to <strong>7 cards</strong>, choosing to stop and 
          receive your interpretation after 3, 5, or the full 7 cards.
        </p>
      )}
      <p><strong>You have {coins} coins</strong></p>
    </div>
  );
};

export default DailyOutlookDescription;
