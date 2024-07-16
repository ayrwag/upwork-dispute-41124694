'use client';
import React from 'react';
import Image from 'next/image';
import styles from '../styles/Share.module.css';
import SampleReading from './SampleReading';
import { Layout, Reading, SharedReading } from '@/app/types';

interface RightPanelProps {
    isLoading: boolean;
    isGeneric: boolean;
    reading: Reading | null;
    layout: Layout | null;
    sharedReading: SharedReading | null;
}

const RightPanel: React.FC<RightPanelProps> = ({
    isLoading,
    isGeneric,
    reading,
    layout,
    sharedReading
}) => {

    const isSample = isGeneric || !reading || !layout || !sharedReading;

    if (isLoading) {
      return (
        <div>Loading...</div>
      )
    }

  return (
    <div className={styles.rightPanel}>
      {isSample ? (
        <SampleReading />
      ) : (
        <main className={styles.flexGrowContainer}>
        <section className={styles.flexSection}>
            {reading.readingstages.flatMap((stage) =>
                stage.cardDetails.map((card) => (
                    <div key={card.cardId} className={styles.cardItem}>
                        <Image
                            src={`/decks/${sharedReading.folder}/${card.cardImageLink}`}
                            alt={card.cardName}
                            className={styles.cardImage}
                            width={sharedReading.cardcount < 4 ? sharedReading.imagewidth / 2 : sharedReading.imagewidth / 3}
                            height={sharedReading.cardcount < 4 ? sharedReading.imageheight / 2 : sharedReading.imageheight / 3}
                        />
                        <p className={styles.cardName}>{card.cardName}</p>
                    </div>
                ))
            )}
        </section>
    </main>
)}
    </div>
  )
};

export default RightPanel;
