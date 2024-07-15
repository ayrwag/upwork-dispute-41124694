// app/reading/[id]/page.tsx
'use client';
import React, {useState, useEffect } from 'react';
import withAuth from '../../hooks/withAuth';
import { useRouter } from 'next/navigation';
import axios, { AxiosRequestConfig } from 'axios';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';
import { Reading, Layout, ReadingStage, SharedReading } from '../../types';
import Image from 'next/image';
import AALayout from '../../components/AALayout';
import styles from '../../components/AALayout.module.css'
import { useUserStore } from '../../store/userStore';
import { useSessionManagement } from '../../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../../components/BreadcrumbComponent';
import CustomButton from '@/app/components/CustomButton';
import ShareComponent from '../../components/ShareComponent';
import { driver } from 'driver.js';
import "driver.js/dist/driver.css";

interface PageProps {
    id: string;
}

const getDisplayKeywords = (keywords: string | undefined) => {
  const keywordList = keywords ? keywords.split(", ") : [];
  const halfKeywords = keywordList.slice(0, Math.floor(keywordList.length / 2)).join(", ");
  const result = halfKeywords ? halfKeywords : '';
  return (result);
};

const ReadingDisplayPage: React.FC<{ params: { id: string } }> = ({ params }) => {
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
                let url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/${params.id}`;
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
                const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/shared/reading/${params.id}`;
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
    }, [token, params.id, router]);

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
            "readingid": parseInt(params.id), 
            "cardcount": 1, // TODO - get card count from user
            "isinterpretationshown": true, // TODO - get from user
            "isusernameshown": true, // TODO - get from user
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
                  <h1>Reading From Your History</h1>
              </div>
              {isLoading && (
                  <div>Loading...</div>
              )}
              {reading && layout && (
                  <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                      <section className="text-lg leading-loose">
                          <h2 className="text-2xl font-bold">{layout.name}</h2>
                          <p>{layout.description}</p>
                          <p>Reading date/time: {new Date(reading.timestamputc).toLocaleString()}</p>
                      </section>
                      {(!sharedReading || (sharedReading && !sharedReading.isshared)) && reading.iscomplete && (
                          <div className="flex flex-col items-center my-4">
                              <div className="p-2">
                                  <CustomButton type='action' onClick={handleShareReading}>
                                      Share Reading
                                  </CustomButton>
                              </div>
                          </div>
                      )}
                      {sharedReading && sharedReading.isshared && (
                          <div className="flex flex-col items-center my-4">
                              <p className="text-center mb-4">
                                  <div className='share-component'>
                                  <ShareComponent 
                                      targetUrl={`${window.location.origin}/share/${sharedReading.sharedreadingkey}`} 
                                      firstCardImage={`/decks/${reading.folder}/${reading.readingstages[0].cardDetails[0].cardImageLink}`}
                                  />
                                  </div>
                                  This reading has been shared. Share link: 
                                  <a 
                                    href={`/share/${sharedReading.sharedreadingkey}`} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="text-blue-600 underline ml-1"
                                >
                                    {`/share/${sharedReading.sharedreadingkey}`}
                                </a>
                              </p>
                          </div>
                      )}
                      <section className="flex flex-wrap justify-center items-center">
                          {reading.readingstages.flatMap(stage => stage.cardDetails.map(card => (
                              <div key={card.cardId} className="p-2">
                                  <Image 
                                      src={`/decks/${reading.folder}/${card.cardImageLink}`} 
                                      alt={card.cardName} 
                                      className="rounded shadow-lg" 
                                      width={cardCount < 4 ? (reading.cardwidth / 2)  : (reading.cardwidth / 3)}
                                      height={cardCount < 4 ? (reading.cardheight / 2) : (reading.cardheight / 3)}
                                  />
                                  <p className="text-center mt-1">{card.cardName}</p>
                              </div>
                          )))}
                      </section>
                      {reading.readingstages.map(stage => stage.interpretation.interpretation && (
                          <div key={stage.readingstageid} className="mt-4 p-4 bg-blue-100 rounded">
                              <h2 className="text-xl font-semibold">Interpretation for Stage {stage.position}</h2>
                              <p>{stage.interpretation.interpretation}</p>
                              {stage.interpretation.keywords && (
                                  <p className="mt-2"><strong>Keywords:</strong> {getDisplayKeywords(stage.interpretation.keywords)}</p>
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
