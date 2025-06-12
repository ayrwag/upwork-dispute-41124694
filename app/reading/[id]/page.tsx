// app/reading/[id]/page.tsx
'use client';
import React, {useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import withAuth from '../../hooks/withAuth';
import { useRouter } from 'next/navigation';
import axios, { AxiosRequestConfig } from 'axios';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';
import { Reading, Layout, ReadingStage, SharedReading } from '../../types';
import Image from 'next/image';
import AALayout from '../../components/AALayout';
import styles from './ReadingDisplayPage.module.css';
import { useUserStore } from '../../store/userStore';
import { useSessionManagement } from '../../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../../components/BreadcrumbComponent';
import CustomButton from '@/app/components/CustomButton';
import ShareComponent from '../../components/ShareComponent';
import { driver } from 'driver.js';
import "driver.js/dist/driver.css";
import FavoriteComponent from '@/app/components/FavoriteComponent';

const getDisplayKeywords = (keywords: string | undefined) => {
  const keywordList = keywords ? keywords.split(", ") : [];
  const halfKeywords = keywordList.slice(0, Math.floor(keywordList.length / 2)).join(", ");
  return halfKeywords || '';
};

const ReadingDisplayPage: React.FC = () => {
    const params = useParams();
    const id = params.id as string;
    const [reading, setReading] = useState<Reading | null>(null);
    const [layout, setLayout] = useState<Layout | null>(null);
    const [sharedReading, setSharedReading] = useState<SharedReading | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isJustShared, setIsJustShared] = useState(false);
    const router = useRouter();
    const token = useAuthConfig();
    const [cardCount, setCardCount] = useState(0);
    const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);

    const driverObj = driver({
        popoverClass: 'driverjs-theme',
        stagePadding: 4,
        doneBtnText: "Ok",
        overlayColor: 'rgba(0, 0, 0, 0)',
    });

    useSessionManagement(checkTokenAndLogout);

    useEffect(() => {
        if (!token || token === 'invalid token') return;
        const fetchReadingAndLayout = async (headers: AxiosRequestConfig) => {
            try {
                let url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/${id}`;
                const readingResponse = await axios.get(url, headers);
                if (readingResponse) {
                    setReading(readingResponse.data);
                    let cardCount = 0;
                    readingResponse.data.readingstages.forEach((readingStage: ReadingStage) => {
                        cardCount += readingStage.cardDetails.length;
                    });
                    setCardCount(cardCount);
                }
                url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts/${readingResponse.data.layoutid}`;
                const layoutResponse = await axios.get(url, headers);
                setLayout(layoutResponse.data);
            } catch (error) {
                console.error('Error fetching history:', error);
                router.push('/error');
            }
            try {  
                const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/shared/reading/${id}`;
                const sharedReadingResponse = await axios.get(url, headers);
                setSharedReading(sharedReadingResponse.data);
            } catch (error) {
                setSharedReading(null);
            } finally {
                setIsLoading(false);
            }
        };
        setIsLoading(false);
        const headers = createAuthHeaders(token);
        fetchReadingAndLayout(headers);
    }, [token, id, router]);

    const updateSharedReading = async (isShared: boolean) => {
      try {
        const headers = createAuthHeaders(token);
        const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/shared/${sharedReading?.sharedreadingkey}`;
        const response = await axios.put(url, 
          {
            "isshared": sharedReading?.isshared || false
          }, headers);
        setSharedReading(response.data);
      } catch (error) {
        console.error('Error sharing reading:', error);
        router.push('/error');
      }
    };

    const handleShareReading = async () => {
      if (sharedReading) {
        if (!sharedReading.isshared) {
            updateSharedReading(true);
        }
        return;
      }
      try {
        const headers = createAuthHeaders(token);
        const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/shared/`;
        const response = await axios.post(url, 
          {
            "readingid": parseInt(id), 
            "cardcount": cardCount,
            "isinterpretationshown": true,
            "isusernameshown": true,
            "isshared": true
          }, headers);
        setSharedReading(response.data);
        setIsJustShared(true);
      } catch (error) {
        console.error('Error sharing reading:', error);
        router.push('/error');
      }
    };

    if (isJustShared) {
        driverObj.highlight ({
            element: '.share-component',
            popover: {
                side: 'right',
                title: 'Share Reading',
                description: 'Click this icon to see all the ways you can share your reading.'
            }
        });
    }

    return (
      <AALayout>
          <BreadcrumbComponent location="Reading Detail" />
          <div className={styles.contentContainer}>
              <div className={styles.content}>
                  <h1 className={styles.title}>Reading From Your History</h1>
              </div>
              {isLoading && (
                  <div className={styles.loading}>Loading...</div>
              )}
              {reading && layout && (
                  <main className={styles.main}>
                      <section className={styles.header}>
                          <h2 className={styles.layoutName}><FavoriteComponent entityType='reading' entityId={Number(reading.readingid)} /> {layout.name}</h2>
                          <p className={styles.readingDate}>When: {new Date(reading.timestamputc).toLocaleString()}</p>
                      </section>
                      {(!sharedReading || (sharedReading && !sharedReading.isshared)) && reading.iscomplete && (
                          <div className={styles.shareButtonContainer}>
                              <CustomButton type='action' onClick={handleShareReading}>
                                  Share Reading
                              </CustomButton>
                          </div>
                      )}
                      {sharedReading && sharedReading.isshared && (
                          <div className={styles.sharedReadingInfo}>
                              <p>
                                  <ShareComponent 
                                      targetUrl={`${window.location.origin}/share/${sharedReading.sharedreadingkey}`} 
                                      firstCardImage={`/decks/${reading.folder}/${reading.readingstages[0].cardDetails[0].cardImageLink}`}
                                  />
                                  This reading has been shared. Share link: 
                                  <a 
                                    href={`/share/${sharedReading.sharedreadingkey}`} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className={styles.shareLink}
                                >
                                    {`/share/${sharedReading.sharedreadingkey}`}
                                </a>
                              </p>
                          </div>
                      )}
                      <section className={styles.cardsGrid}>
                          {reading.readingstages.flatMap(stage => stage.cardDetails.map(card => (
                              <div key={card.cardId} className={styles.cardContainer}>
                                  <Image 
                                      src={`/decks/${reading.folder}/${card.cardImageLink}`} 
                                      alt={card.cardName} 
                                      className={styles.cardImage} 
                                      width={cardCount < 4 ? (reading.cardwidth / 2)  : (reading.cardwidth / 3)}
                                      height={cardCount < 4 ? (reading.cardheight / 2) : (reading.cardheight / 3)}
                                  />
                                  <p className={styles.cardName}>{card.cardName}</p>
                              </div>
                          )))}
                      </section>
                      {reading.readingstages.map(stage => stage.interpretation.interpretation && (
                          <div key={stage.readingstageid} className={styles.interpretation}>
                              <h2 className={styles.interpretationTitle}>Interpretation for Stage {stage.position}</h2>
                              <p>{stage.interpretation.interpretation}</p>
                              {stage.interpretation.keywords && (
                                  <p className={styles.keywords}><strong>Keywords:</strong> {getDisplayKeywords(stage.interpretation.keywords)}</p>
                              )}
                          </div>
                      ))}
                  </main>
              )}
          </div>
          <CustomButton type='close' onClick={() => router.back()}>
              Close
          </CustomButton>
      </AALayout>
  );
};

export default withAuth(ReadingDisplayPage);
