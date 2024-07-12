// app/components/TourStartComponent.tsx
import React, { useState, useEffect } from "react";
import Image from 'next/image';
import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import styles from './TourStartComponent.module.css';
import { TourStep } from '@/app/types'; // Ensure this type matches your step definition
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
    localStorage.removeItem(`${tourKey}Done`); // Resets the tour completion status
    window.location.reload(); // Reload the page to restart the tour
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
      <button onClick={hideTourIcon} className={styles.hideIcon}>X</button>
      <div className={styles.tourText}>Tour</div>
    </div>
  );
};

export default TourStartComponent;
