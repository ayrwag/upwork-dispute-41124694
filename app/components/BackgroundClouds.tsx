// app/components/BackgroundClouds.tsx
import React from 'react';
import Image from 'next/image';
import styles from './BackgroundClouds.module.css';
import Cloud1 from '../../public/landing/clouds/cloud1.png';
import Cloud2 from '../../public/landing/clouds/cloud2.png';
import Cloud3 from '../../public/landing/clouds/cloud3.png';
import Cloud4 from '../../public/landing/clouds/cloud4.png';
import Cloud5 from '../../public/landing/clouds/cloud5.png';

const BackgroundClouds: React.FC = () => {
  return (
    <div className={styles.clouds}>
      <Image src={Cloud1} alt="Cloud 1" className={`${styles.cloud} ${styles.cloud1}`} priority />
      <Image src={Cloud2} alt="Cloud 2" className={`${styles.cloud} ${styles.cloud2}`} priority />
      <Image src={Cloud3} alt="Cloud 3" className={`${styles.cloud} ${styles.cloud3}`} priority />
      <Image src={Cloud4} alt="Cloud 4" className={`${styles.cloud} ${styles.cloud4}`} priority />
      <Image src={Cloud5} alt="Cloud 5" className={`${styles.cloud} ${styles.cloud5}`} priority />
    </div>
  );
};

export default BackgroundClouds;
