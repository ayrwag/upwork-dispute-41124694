// components/mobile/StageNavigation.tsx
import React from 'react';
import styles from './StageNavigation.module.css';

interface StageNavigationProps {
  currentStageIndex: number;
  totalStages: number;
  onPrevious: () => void;
  onNext: () => void;
}

const StageNavigation: React.FC<StageNavigationProps> = ({ currentStageIndex, totalStages, onPrevious, onNext }) => {
  return (
    <div className={styles.stageNavigation}>
      <button onClick={onPrevious} disabled={currentStageIndex === 0} className={styles.navButton}>
        ◀
      </button>
      <span className={styles.stageIndicator}>{`Stage ${currentStageIndex + 1} of ${totalStages}`}</span>
      <button onClick={onNext} disabled={currentStageIndex === totalStages - 1} className={styles.navButton}>
        ▶
      </button>
    </div>
  );
};

export default StageNavigation;
