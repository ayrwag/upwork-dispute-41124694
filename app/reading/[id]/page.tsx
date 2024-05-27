// app/reading/[id]/page.tsx
'use client';
import React, {useState, useEffect } from 'react';
import withAuth from '../../hooks/withAuth';
import { useRouter } from 'next/navigation';
import axios, { AxiosRequestConfig } from 'axios';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';
import { Reading, Layout, ReadingStage } from '../../types';
import Image from 'next/image';
import AALayout from '../../components/AALayout';
import styles from '../components/AALayout.module.css'
import { useUserStore } from '../../store/userStore';
import { useSessionManagement } from '../../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../../components/BreadcrumbComponent';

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
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const token = useAuthConfig();
    const [domLoaded, setDomLoaded] = useState(false);
    const [cardCount, setCardCount] = useState(0);
    const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);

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
            } finally {
              setIsLoading(false);
            }
        };
        setDomLoaded(true);
        const headers = createAuthHeaders(token);
        fetchReadingAndLayout(headers);
    }, [token, params.id]);
    
    return (
      <AALayout>
      <BreadcrumbComponent location="Reading Detail" />
      <div className="min-h-screen flex flex-col bg-fixed">
        <div className="header text-center p-6 z-20">
          <h1 className="text-3xl font-bold">Reading From Your History</h1>
        </div>
        {isLoading && (
          <div>Loading...</div>
        )}
        {reading && layout && (
          <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <section className="text-lg leading-loose">
              <h2 className="text-2xl font-bold">{layout.name}</h2>
              <p>{layout.description}</p>
              <p className="font-semibold">Reading date/time: {new Date(reading.timestamputc).toLocaleString()}</p>
            </section>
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
      <button type='submit' className='fixed bottom-4 right-4 btn btn-secondary' onClick={() => router.back()}>
        Close
      </button>
      </AALayout>
    );
};

export default withAuth(ReadingDisplayPage);
