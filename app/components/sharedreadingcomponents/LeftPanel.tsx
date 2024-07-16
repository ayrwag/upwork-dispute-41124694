'use client';
import React from 'react';
import Image from 'next/image';
import styles from '../styles/Share.module.css';

interface LeftPanelProps {
    isLoading: boolean;
    isGeneric: boolean;
    reading: any;
    layout: any;
    sharedReading: any;
}

const LeftPanel: React.FC<LeftPanelProps> = ({
    isLoading,
    isGeneric,
    reading,
    layout,
    sharedReading
}) => {

    const isSample = isGeneric || !reading || !layout || !sharedReading;

  return (
    <div className={styles.leftPanel}>
        {!isLoading && isSample && (
          <div className={styles.fullWidthSection}>
          <h2 className={styles.stageTitle}>Reading not found</h2>
          <p className={styles.infoText}>
            I couldn&apos;t find that reading. Here is a sample of what you might find on Atmospheric Arcana.
          </p>
        </div>
      )}
      <div className={styles.layoutContainer}>
        <div className={styles.imageContainer}>
          <Image
            src='/clouds/cloudyback.png'
            alt=''
            priority
            fill
            className={styles.responsiveImage}
            z-index={1}
          />
          {!isLoading && (
            <div className={styles.imageOverlay}>
              <Image 
                src={isSample ? `/layouts/do.png` : `/layouts/${layout?.thumbnail}`}
                alt={isSample ? 'Sample Daily Outlook' : `${layout!.name}`} 
                width={242} height={146} 
              />
            </div>
          )}
        </div>
        <p className={styles.layoutTitle}>
          {isLoading ? 'Loading...' : isSample ? 'This spread is: Sample Daily Outlook' : `${layout?.name}`}
        </p>
        {!isSample && !isLoading && (
          <p className={styles.layoutSubtitle}>Reading date/time: {reading ? new Date(reading.timestamputc).toLocaleString() : ''}</p>
        )}
      </div>
    </div>
  )
};

export default LeftPanel;
