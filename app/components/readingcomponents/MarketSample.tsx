// app/components/MarketSample.tsx
import React from 'react';
import styles from '../AALayout.module.css';

const MarketSample: React.FC = () => {
  return (
    <>
      <p className={styles.description}>
        Welcome to the Tarot Reading Marketplace! Here, you&apos;ll find a variety of Tarot spreads designed to provide insights shaped by the elements, just 
        like the ever-changing weather. Once you&apos;re logged in, you&apos;ll have full access to these unique readings that combine the wisdom of Tarot with 
        atmospheric themes.
      </p>
      <p className={styles.description}>
        Create an account or log in now to explore the spreads, tailor readings to your needs, and gain valuable insights into your life.
      </p>
      <p className={styles.description}>
        <strong>See more spreads when you log in!</strong>
      </p>
    </>
  );
};

export default MarketSample;
