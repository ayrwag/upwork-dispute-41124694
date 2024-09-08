// app/components/DailyOutlookTeaser.tsx
'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './DailyOutlookTeaser.module.css';
import axios from 'axios';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '@/lib/utils';
import { useTeaser } from '../store/useTeaser';

const getKeyForToday = () => {
  const encodedTimeZone = encodeURIComponent(Intl.DateTimeFormat().resolvedOptions().timeZone);
  return `tdo-${encodedTimeZone}`;
};

const isToday = (dateString: string) => {
  const today = new Date();
  const date = new Date(dateString);
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

const DailyOutlookTeaser: React.FC = () => {
  const [backImage, setBackImage] = useState<string>('');
  const [faceImage, setFaceImage] = useState<string>('');
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [showQuestionMark, setShowQuestionMark] = useState<boolean>(false);
  const [isSlideUp, setIsSlideUp] = useState<boolean>(false);
  const token = useAuthConfig();

  const lastClosed = useTeaser((state) => state.lastClosed);
  const closeTeaser = useTeaser((state) => state.close);

  useEffect(() => {
    if (lastClosed && isToday(lastClosed)) {
      return;
    }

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
  }, [token, lastClosed]);

  useEffect(() => {
    if (isLoaded) {
      const timer = setTimeout(() => {
        setIsSlideUp(true);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [isLoaded]);

  if (lastClosed && isToday(lastClosed)) {
    return null;
  }

  return (
    <div className={styles.teaserContainer}>
      {isLoaded && (
        <div className={`${styles.animatedContainer} ${isSlideUp ? styles.slideUp : ''}`}>
          <button onClick={closeTeaser} className={styles.closeButton} aria-label="Close">
            &times;
          </button>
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
