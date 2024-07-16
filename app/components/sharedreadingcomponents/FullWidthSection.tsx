'use client';
import React from 'react';
import styles from '../styles/Share.module.css';
import { Layout, Reading, SharedReading } from '@/app/types';
import SampleInterpretation from './SampleInterpretation';

interface RightPanelProps {
    isLoading: boolean;
    isGeneric: boolean;
    reading: Reading | null;
    layout: Layout | null;
    sharedReading: SharedReading | null;
}

const getDisplayKeywords = (keywords: string | undefined) => {
    const keywordList = keywords ? keywords.split(", ") : [];
    const halfKeywords = keywordList.slice(0, Math.floor(keywordList.length / 2)).join(", ");
    const result = halfKeywords ? halfKeywords : '';
    return result;
};

const FullWidthSection: React.FC<RightPanelProps> = ({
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
    <div className={styles.fullWidthSection}>
      {isSample ? (
        <SampleInterpretation />
      ) : (
        <>
          {reading.readingstages.map((stage) => (
            stage.interpretation && stage.interpretation.interpretation && (
              <div key={stage.readingstageid} className={styles.stageContainer}>
                <h2 className={styles.stageTitle}>Interpretation for Stage {stage.position}</h2>
                <p>{stage.interpretation.interpretation}</p>
                {stage.interpretation.keywords && (
                  <p className={styles.stageKeywords}><strong>Keywords:</strong> {getDisplayKeywords(stage.interpretation.keywords)}</p>
                )}
              </div>
            )
          ))}
        </>
      )}
    </div>
  )
};

export default FullWidthSection;
