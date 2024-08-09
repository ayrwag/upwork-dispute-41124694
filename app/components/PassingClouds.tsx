// app/components/PassingClouds.tsx
'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import Cloud1 from '../../public/clouds/cloud1.png';
import Cloud2 from '../../public/clouds/cloud2.png';
import Cloud3 from '../../public/clouds/cloud3.png';
import Cloud4 from '../../public/clouds/cloud4.png';
import Cloud5 from '../../public/clouds/cloud5.png';
import styles from './PassingClouds.module.css';

const PassingClouds: React.FC = () => {
  useEffect(() => {
    const clouds = document.querySelectorAll<HTMLImageElement>('.cloud');
    clouds.forEach(cloud => {
      const randomX = Math.random() * 100 - 50; // Random position between -50% to +50%
      cloud.style.transform = `translateX(${randomX}%)`;
    });
  }, []);

  return (
    <div className={styles.clouds}>
      <Image src={Cloud1} className={`${styles.cloud} cloud`} style={{ '--i': 3 } as React.CSSProperties} alt="Cloud 1" />
      <Image src={Cloud2} className={`${styles.cloud} cloud`} style={{ '--i': 3.3 } as React.CSSProperties} alt="Cloud 2" />
      <Image src={Cloud3} className={`${styles.cloud} cloud`} style={{ '--i': 3.6 } as React.CSSProperties} alt="Cloud 3" />
      <Image src={Cloud4} className={`${styles.cloud} cloud rotate`} style={{ '--i': 3.9 } as React.CSSProperties} alt="Cloud 4" />
      <Image src={Cloud5} className={`${styles.cloud} cloud rotate`} style={{ '--i': 4.2 } as React.CSSProperties} alt="Cloud 5" />
    </div>
  );
};

export default PassingClouds;
