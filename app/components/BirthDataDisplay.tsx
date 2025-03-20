// app/components/BirthDataDisplay.tsx
import React from 'react';
import styles from '../natalchart/Page.module.css';

interface BirthLocationData {
  userlocationid: number;
  userid: number;
  locationtype: string;
  displayname: string;
  latitude: number;
  longitude: number;
  locationtext: string | null;
  timezone: string;
  createdAt: string;
  updatedAt: string;
}

interface BirthDataDisplayProps {
  birthData: BirthLocationData | null;
  isLoading: boolean;
}

const BirthDataDisplay: React.FC<BirthDataDisplayProps> = ({ 
  birthData, 
  isLoading 
}) => {
  if (isLoading) {
    return (
      <div className={styles.birthDataContainer}>
        <div className={styles.loadingIndicator}>Loading birth data...</div>
      </div>
    );
  }

  if (!birthData) {
    return (
      <div className={styles.birthDataContainer}>
        <div className={styles.noBirthData}>
          No birth data available. Please generate your natal chart first.
        </div>
      </div>
    );
  }

  return (
    <div className={styles.birthDataContainer}>
      <h3 className={styles.birthDataTitle}>Your Birth Information</h3>
      <div className={styles.birthDataGrid}>
        <div className={styles.birthDataItem}>
          <span className={styles.birthDataLabel}>Location:</span>
          <span className={styles.birthDataValue}>{birthData.displayname}</span>
        </div>
        <div className={styles.birthDataItem}>
          <span className={styles.birthDataLabel}>Details:</span>
          <span className={styles.birthDataValue}>{birthData.locationtext || 'N/A'}</span>
        </div>
        <div className={styles.birthDataItem}>
          <span className={styles.birthDataLabel}>Coordinates:</span>
          <span className={styles.birthDataValue}>
            {typeof birthData.latitude === 'number' ? birthData.latitude.toFixed(4) : birthData.latitude},&nbsp;
            {typeof birthData.longitude === 'number' ? birthData.longitude.toFixed(4) : birthData.longitude}
          </span>
        </div>
        <div className={styles.birthDataItem}>
          <span className={styles.birthDataLabel}>Timezone:</span>
          <span className={styles.birthDataValue}>{birthData.timezone}</span>
        </div>
      </div>
    </div>
  );
};

export default BirthDataDisplay;
