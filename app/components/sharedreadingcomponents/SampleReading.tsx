'use client';
import React from 'react';
import Image from 'next/image';
import styles from '../styles/Share.module.css';

const SampleReading: React.FC = () => {

  return (
    <main className={styles.flexGrowContainer}>
      <div>
        <section className={styles.flexSection}>
          <section className={styles.flexSection}>
            {[
              { name: 'The Fool', file: 'fool.jpg' },
              { name: 'Ace of Cups', file: 'cups01.jpg' },
              { name: 'The Magician', file: 'magician.jpg' },
              { name: 'Six of Swords', file: 'swords06.jpg' },
              { name: 'Ten of Pentacles', file: 'pents10.jpg' }
            ].map((card, index) => (
              <div key={index} className={styles.cardItem}>
                <Image
                  src={`/decks/riderwaite/${card.file}`}
                  alt={card.name}
                  className={styles.cardImage}
                  width={150}
                  height={250}
                />
                <p className={styles.cardName}>{card.name}</p>
              </div>
            ))}
          </section>
        </section>
      </div>
    </main>
  )

};

export default SampleReading;
