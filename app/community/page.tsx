// app/community/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import LoadingPage from '../components/LoadingPage';
import { CollectiveCard } from '../types';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import Image from 'next/image';
import Link from 'next/link';
import styles from './community.module.css';
import AALayout from '../components/AALayout';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';

const getBackSrc = ( card: CollectiveCard ) => {
    return `/decks/${card.folder}/${card.deckbackimageurl}`;
}

const getImageSrc = ( card: CollectiveCard ) => {
    return `/decks/${card.folder}/${card.imageurl}`;
};

function CardDisplay({ card }: { card: CollectiveCard }) {
    const cardBack = getBackSrc(card);
    return (
        <>
        <BreadcrumbComponent location="Community" />
        <div className={styles.cardDisplay}>
            <div className="absolute" style={{ width: '100px', height: '150px', transform: 'translateY(-120px)' }}>
                <Image src={cardBack} alt="Card Back" width={100} height={150} layout="fixed"  className='opacity-60'/>
            </div>
            <div className="absolute" style={{ width: '100px', height: '150px', transform: 'translate(-97px, -75px)' }}>
                <Image src={cardBack} alt="Card Back" width={100} height={150} layout="fixed" className='opacity-60' />
            </div>
            <div className="absolute" style={{ width: '100px', height: '150px', transform: 'translate(97px, -75px)' }}>
                <Image src={cardBack} alt="Card Back" width={100} height={150} layout="fixed"  className='opacity-60'/>
            </div>
            <div className="absolute" style={{ width: '100px', height: '150px', transform: 'translate(-97px, 75px)' }}>
                <Image src={cardBack} alt="Card Back" width={100} height={150} layout="fixed"  className='opacity-60'/>
            </div>
            <div className="absolute" style={{ width: '100px', height: '150px', transform: 'translate(97px, 75px)' }}>
                <Image src={cardBack} alt="Card Back" width={100} height={150} layout="fixed"  className='opacity-60'/>
            </div>
            <div className="absolute" style={{ width: '100px', height: '150px', transform: 'translateY(120px)' }}>
                <Image src={cardBack} alt="Card Back" width={100} height={150} layout="fixed"  className='opacity-60'/>
            </div>

            <div className="absolute" style={{ width: '165px', height: '275px', transform: 'translate(1px, 1px)' }}>
                <Image 
                    src={getImageSrc(card)} 
                    alt={card.title} 
                    width={200}
                    height={300}
                    layout="intrinsic"
                />
            </div>
        </div>
        <div className={styles.cardContainer}>
            <div className={styles.card}>
                <h2 className="text-lg font-bold">{card.title} ({card.arcana} arcana)</h2>
                <p className="text-lg text-gray-700">{card.interpretation}</p>
                <p className="text-sm text-gray-500 mt-1 italic">{card.keywords}</p>
            </div>
        </div>
        </>
    );
}

const CommunityPage: React.FC = () => {
    const [collectiveCard, setCollectiveCard] = useState<CollectiveCard | null>(null);
    const router = useRouter();

    useEffect(() => {
        const fetchCollectiveCard = async () => {
            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/collectiveCards`);
                console.log(response);
                setCollectiveCard(response.data);
            } catch (error) {
                console.error('Error fetching collective card:', error);
            }
        };
        fetchCollectiveCard();
    }, []);

    useEffect(() => {
        if (collectiveCard) {
            console.log('Collective card is', collectiveCard);
        }
    }, [collectiveCard]);

    console.log(collectiveCard?.outlookdate?.toString());
    const formattedDate = collectiveCard?.outlookdate? `Collective Card for ${format(collectiveCard?.outlookdate, 'MMMM do')}` : null;
    console.log(formattedDate);

    return ( 
        <AALayout>
        <div className="min-h-screen flex flex-col">
            {collectiveCard && (
                <>
                    <div className="header text-center p-6 z-20">
                        <h2 className="text-2xl font-bold mb-4">Today&apos;s Collective Card</h2>
                    </div>
                    <main className="flex-grow px-4 sm:px-6 lg:px-8">
                        <CardDisplay card={collectiveCard} />
                    </main>
                </>
            )};
            {!collectiveCard && (
                <LoadingPage />
            )};
            <div className="flex justify-center mt-8 mb-4">
                <Link href="/" className="btn btn-primary fixed right-3 bottom-3">
                    Return to Home
                </Link>
            </div>
        </div>
      </AALayout>
    );
  };
  
export default CommunityPage;
