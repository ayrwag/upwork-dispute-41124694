// app/components/readingcomponents/DailyOutlookImage.tsx
import React from 'react';
import Image from 'next/image';
import DeckBack from '../../../public/decks/riderwaite/cardback.png';
import styles from './DailyOutlookForm.module.css';

const DailyOutlookImage: React.FC = () => {
    const images = [
        '/images/day1.png',
        '/images/day2.png',
        '/images/day3.png',
        '/images/day4.png',
        '/images/day5.png',
        '/images/day6.png',
        '/images/day7.png',
    ];

    return (
      <div className={styles.cardsContainer}>
        {[...Array(7)].map((_, index) => (
          <div key={index} className={`${styles.card} ${styles[`card${index + 1}`]}`}>
            <Image src={DeckBack} alt="Card Back" className={styles.cardImage} />
          </div>
        ))}
      </div>
);
};

export default DailyOutlookImage;