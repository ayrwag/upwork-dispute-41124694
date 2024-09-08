// app/components/TourStartComponent.tsx
'use client';
import React, { useState, useEffect } from "react";
import Image from 'next/image';
import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import styles from './TourStartComponent.module.css';
import { TourStep } from '@/app/types';
import CloudIcon from '../../public/icons/cloud.svg';
import BoltIcon from '../../public/icons/bolt.svg';

interface TourStartComponentProps {
  tourSteps: TourStep[];
  tourKey: string;
}

const TourStartComponent: React.FC<TourStartComponentProps> = ({ tourSteps, tourKey }) => {
  const [isTourStarted, setIsTourStarted] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(`${tourKey}Done`) === 'true') { 
      return; 
    }
    const driverObj = driver({
      showProgress: true,
      overlayColor: 'rgba(0, 0, 0, 0.2)',
      onDestroyStarted: () => {
        setIsTourStarted(false);
        localStorage.setItem(`${tourKey}Done`, 'true');
        driverObj.destroy();
      },
      steps: tourSteps.map((step) => ({
        element: step.element,
        popover: {
          title: step.title,
          description: step.description,
        },
      })),
    });

    setIsTourStarted(true);
    driverObj.drive();
  }, [tourSteps, tourKey]);

  const handleIconClick = () => {
    localStorage.removeItem(`${tourKey}Done`);
    window.location.reload();
  };

  const hideTourIcon = () => {
    localStorage.setItem(`${tourKey}Hidden`, 'true');
  };
  
  // Optionally render nothing if the icon is set to be hidden
  if (localStorage.getItem(`${tourKey}Hidden`) === 'true') {
    return null;
  }

  return (
    <div className={styles.iconContainer} onClick={handleIconClick}>
      <Image src={CloudIcon} alt="Cloud Icon" className={isTourStarted ? styles.fadedCloudIcon : styles.cloudIcon} />
      <Image src={BoltIcon} alt="Bolt Icon" className={isTourStarted ? styles.fadedBoltIcon : styles.boltIcon} />
      <button onClick={hideTourIcon} className={styles.hideIcon}>&times;</button>
      <div className={styles.tourText}>Tour</div>
    </div>
  );
};

export default TourStartComponent;
