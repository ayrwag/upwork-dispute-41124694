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
import cardstyles from './community.module.css';
import PubLayout from '../components/PubLayout';
import styles from '../components/AALayout.module.css';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import { useUserStore } from '../store/userStore';
import TopStatusBar from '../components/TopStatusBar';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';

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
        <div className={cardstyles.cardDisplay}>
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
        <div className={cardstyles.cardContainer}>
            <div className={cardstyles.card}>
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
    const user = useUserStore((state) => state.user);

    useEffect(() => {
        const fetchCollectiveCard = async () => {
            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/collectiveCards`);
                console.log(response);
                setCollectiveCard(response.data);
            } catch (error) {
                console.error('Error fetching collective card:', error);
                router.push('/error');
            }
        };
        fetchCollectiveCard();
    }, [router]);

    useEffect(() => {
        if (collectiveCard) {
            console.log('Collective card is', collectiveCard);
        }
    }, [collectiveCard]);

    console.log(collectiveCard?.outlookdate?.toString());
    const formattedDate = collectiveCard?.outlookdate? `Collective Card for ${format(collectiveCard?.outlookdate, 'MMMM do')}` : null;
    console.log(formattedDate);

    return ( 
        <PubLayout>
        <BreadcrumbComponent location="Community" />
        {user ? (
            <TopStatusBar />
        ) : (
            <>
                <div className={styles.statusbar}>
                    <LogoComponent />
                </div>
                <div
                    className="flex fixed text-white items-center"
                    style={{ right: 35, top: 24, zIndex: 20 }}
                >
                    <LoginOrSignup />
                </div>
            </>
        )}
        <div className="min-h-screen flex flex-col">
            {collectiveCard && (
                <>
                    <div className={styles.contentContainer}>
                        <div className={styles.content}>
                            <h1>Today&apos;s Collective Card</h1>
                        </div>
                        <main className="flex-grow px-4 sm:px-6 lg:px-8">
                            <CardDisplay card={collectiveCard} />
                        </main>
                    </div>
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
      </PubLayout>
    );
  };
  
export default CommunityPage;
