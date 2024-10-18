// ReadingInterpretationBox.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { Skeleton } from "@/components/ui/skeleton"
import styles from '../ReadingLayout.module.css';
import '../styles/accordion.css';

const ReadingInterpretationComponent = ({ output }: { output: string }) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    setIsLoading(false);
  }
  , []);

  if (isLoading) {
    return null;
  }

  return (
    <>
      {output && (
        <div className={styles.interpretation}>
          <div className='acc-panel-content'>
          <div className={`${styles.interpretationheader} ${styles.textPrimary}`}>
              Your Interpretation
            </div>
            <p className={`${styles.interpretationtext} ${styles.textPrimary}`}>
              {output === 'skeleton' ? (
                <Skeleton className="h-[245px] w-[245px] rounded-x1"></Skeleton>
              ) : (
                output
              )}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default ReadingInterpretationComponent;
