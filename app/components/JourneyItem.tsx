'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import styles from './JourneyItem.module.css';
import Starburst from '../../public/icons/journey-starburst.svg';

interface JourneyItemProps {
  imageSrc: string;
  title: string;
  description: string;
  url: string;
}

const JourneyItem: React.FC<JourneyItemProps> = ({ imageSrc, title, description, url }) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(url);
  };

  return (
    <div onClick={handleClick} className={styles['journey-item-container']}>
      <div className={styles['image-container']}>
        <Image src={Starburst} alt='' style={{ position: 'absolute', width: '100%', height: '100%' }} />
        <Image
          src={imageSrc}
          alt="Journey Icon"
          width={50}
          height={50}
          className={styles['journey-icon']}
        />
      </div>
      <h3 className={styles.h3}>{title}</h3>
      <p className={styles.p}>{description}</p>
    </div>
  );
};

export default JourneyItem;
