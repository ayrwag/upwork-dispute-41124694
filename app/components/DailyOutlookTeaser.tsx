// app/components/DailyOutlookTeaser.tsx
'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './DailyOutlookTeaser.module.css';
import axios from 'axios';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '@/lib/utils';

const getKeyForToday = () => {
  const encodedTimeZone = encodeURIComponent(Intl.DateTimeFormat().resolvedOptions().timeZone);
  return `tdo-${encodedTimeZone}`;
};

const DailyOutlookTeaser: React.FC = () => {
  const [backImage, setBackImage] = useState<string>('');
  const [faceImage, setFaceImage] = useState<string>('');
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [showQuestionMark, setShowQuestionMark] = useState<boolean>(false);
  const [isSlideUp, setIsSlideUp] = useState<boolean>(false);
  const token = useAuthConfig();

  useEffect(() => {
    if (!token || token === 'invalid token') return;

    const fetchTeaserData = async () => {
      const headers = createAuthHeaders(token);
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/${getKeyForToday()}`,
          headers
        );

        if (response.data.message === "Reading not found") {
          setBackImage('/decks/riderwaite/cardback.png');
          setShowQuestionMark(true);
          setIsLoaded(true);
          return;
        }

        const firstStage = response.data.readingstages[0];
        if (firstStage && firstStage.interpretation) {
          return;
        }

        setBackImage(response.data.backImageUrl);
        setFaceImage(response.data.faceImageUrl);
        setIsLoaded(true);

      } catch (error) {
        console.error('Error fetching teaser data:', error);
      }
    };

    fetchTeaserData();
  }, [token]);

  useEffect(() => {
    if (isLoaded) {
      const timer = setTimeout(() => {
        setIsSlideUp(true);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [isLoaded]);

  return (
    <div className={styles.teaserContainer}>
      {isLoaded && (
        <div className={`${styles.animatedContainer} ${isSlideUp ? styles.slideUp : ''}`}>
          {showQuestionMark ? (
            <Link href="/do" className={styles.link}>
              <Image
                src={backImage}
                alt="Back Image with Question Mark"
                fill
                className={styles.backImage}
                sizes="(max-width: 1080px) 120px, 15vw"
              />
              <span className={styles.questionMark}>?</span>
            </Link>
          ) : (
            <>
              <Image
                src={backImage}
                alt="Back Image"
                fill
                className={styles.backImage}
                sizes="(max-width: 1080px) 120px, 15vw"
              />
              <Image
                src={faceImage}
                alt="Face Image"
                fill
                className={`${styles.faceImage} ${isSlideUp ? styles.revealFace : ''}`}
                sizes="(max-width: 1080px) 120px, 15vw"
              />
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default DailyOutlookTeaser;
