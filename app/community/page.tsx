// app/community/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { CollectiveCard } from '../types';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import cardstyles from './community.module.css';
import PubLayout from '../components/PubLayout';
import styles from '../components/AALayout.module.css';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import { useUserStore } from '../store/userStore';
import TopStatusBar from '../components/TopStatusBar';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';
import CustomButton from '../components/CustomButton';
import CreateAccountButton from '../components/CreateAccountButton';
import { ValidateCtaToast } from '../components/ValidateCtaToast';

const getBackSrc = ( card: CollectiveCard ) => {
    return `/decks/${card.folder}/${card.deckbackimageurl}`;
};

const getImageSrc = ( card: CollectiveCard ) => {
    return `/decks/${card.folder}/${card.imageurl}`;
};

function CardDisplay({ card }: { card: CollectiveCard }) {
    const cardBack = getBackSrc(card);
    return (
        <div className={cardstyles.cardDisplay}>
            <div className={cardstyles.cardBack} style={{ top: '4vh', left: '-2.6vw' }}>
                <Image src={cardBack} alt="Card Back" width={100} height={150} layout="fixed" className='opacity-60' />
            </div>
            <div className={cardstyles.cardBack} style={{ top: '7vh', left: '-7.5vw' }}>
                <Image src={cardBack} alt="Card Back" width={100} height={150} layout="fixed" className='opacity-60' />
            </div>
            <div className={cardstyles.cardBack} style={{ top: '7vh', left: '2.5vw' }}>
                <Image src={cardBack} alt="Card Back" width={100} height={150} layout="fixed" className='opacity-60' />
            </div>
            <div className={cardstyles.cardBack} style={{ top: '25vh', left: '-7.5vw' }}>
                <Image src={cardBack} alt="Card Back" width={100} height={150} layout="fixed" className='opacity-60' />
            </div>
            <div className={cardstyles.cardBack} style={{ top: '25vh', left: '2.5vw' }}>
                <Image src={cardBack} alt="Card Back" width={100} height={150} layout="fixed" className='opacity-60' />
            </div>
            <div className={cardstyles.cardBack} style={{ top: '30vh', left: '-2.6vw' }}>
                <Image src={cardBack} alt="Card Back" width={100} height={150} layout="fixed" className='opacity-60' />
            </div>
            <div className={cardstyles.cardFront}>
                <Image
                    src={getImageSrc(card)}
                    alt={card.title}
                    width={300}
                    height={500}
                    layout="intrinsic"
                />
            </div>
        </div>
    );
}

const CommunityPage: React.FC = () => {
    const [collectiveCard, setCollectiveCard] = useState<CollectiveCard | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const user = useUserStore((state) => state.user);

    useEffect(() => {
        setIsLoading(false);
    }, []);

    useEffect(() => {
        const fetchCollectiveCard = async () => {
            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/collectiveCards`);
                setCollectiveCard(response.data);
            } catch (error) {
                console.error('Error fetching collective card:', error);
                router.push('/error');
            }
        };
        fetchCollectiveCard();
    }, [router]);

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
                    <div className={styles.loginSignup}>
                        <LoginOrSignup />
                    </div>
                </>
            )}
            <div className={cardstyles.contentContainer}>
                <div className={styles.content}>
                    <h1>Today&apos;s Collective Card</h1>
                </div>
                <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className={cardstyles.contentWrapper}>
                        <div className={cardstyles.columnLeft}>
                            <Image src="/landing/semisun.png" alt='' width={320} height={140} style={{ width: '50%', height: 'auto' }} />
                            <h2 className={cardstyles.columnheader}>Welcome to our Collective Daily Draw!</h2>
                            <p className={cardstyles.columntext}>Each day, we unveil a new Tarot card, providing a collective interpretation to guide and inspire 
                                you. Whether you are a first-time visitor or a returning enthusiast, this page invites you to reflect on the card&apos;s message as it 
                                relates to both the personal and the universal. Explore, connect with others, and find new perspectives or reaffirm your path. Curious? 
                                Sign in or join us to delve deeper into the mysteries of Tarot.</p>
                            <Image src="/landing/semisun.png" alt='' width={320} height={140} style={{ width: '50%', height: 'auto', transform: 'rotate(180deg)'}} />
                            {!user && (
                                <div className={cardstyles.createAccountButtonContainer}>
                                    <CreateAccountButton />
                                </div>
                            )}
                        </div>
                        <div className={cardstyles.columnCenter}>
                            <h1 className={cardstyles.columnheader}>Today&apos;s Collective Card</h1>
                            {!isLoading && collectiveCard ? (
                                <CardDisplay card={collectiveCard} />
                            ) : (
                                <div className={styles.defaultLoader} />
                            )}
                        </div>
                        <div className={cardstyles.columnRight}>
                            {collectiveCard && (
                                <>
                                    <h2 className={cardstyles.columnsubheader}>Interpretation</h2>
                                    <h2 className={cardstyles.cardtitle}>{collectiveCard.title} ({collectiveCard.arcana} arcana)</h2>
                                    <p>{collectiveCard.interpretation}</p>
                                </>
                            )}
                        </div>
                    </div>
                </main>
            </div>
            <div>
                <ValidateCtaToast showOnLoad={user?.isEmailVerified === false} />
            </div>
            <CustomButton type='close' onClick={() => router.push('/')}>
                Close
            </CustomButton>
        </PubLayout>
    );
};

export default CommunityPage;
