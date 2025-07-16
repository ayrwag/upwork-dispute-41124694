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
import { ChevronDown } from 'lucide-react';

const getImageSrc = (card: CollectiveCard): string => {
    return `/decks/${card.folder}/${card.imageurl}`;
};

const CommunityPage: React.FC = () => {
    const [collectiveCard, setCollectiveCard] = useState<CollectiveCard | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const user = useUserStore((state) => state.user);

    useEffect(() => {
        const fetchCollectiveCard = async () => {
            try {
                const response = await axios.get<CollectiveCard>(`${process.env.NEXT_PUBLIC_API_BASE_URL}/collectiveCards`);
                setCollectiveCard(response.data);
            } catch (error) {
                console.error('Error fetching collective card:', error);
                router.push('/error');
            } finally {
                setIsLoading(false);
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
            <div className={cardstyles.pageContainer}>
                <div className={cardstyles.contentContainer}>
                    <div className={cardstyles.content}>
                        <h1>Today&apos;s Collective Card</h1>
                    </div>
                    <div className={cardstyles.scrollMessage}>
                        Scroll down for today&apos;s card
                        <ChevronDown className={cardstyles.chevronDown} />
                    </div>
                    <div className={cardstyles.flexContent}>
                        <div className={`${cardstyles.flexBlock} ${cardstyles.columnLeft}`}>
                            <div className={cardstyles.sunburstBlurbWrapper}>
                                <Image src="/landing/semisun.png" alt="" width={320} height={140} className={cardstyles.sunImage} />
                                <h2>Welcome to our Collective Daily Draw!</h2>
                                <p>
                                    Each day, we unveil a new Tarot card, providing a collective interpretation to guide and inspire you. Whether you are a first-time visitor or a returning
                                    enthusiast, this page invites you to reflect on the card&apos;s message as it relates to both the personal and the universal. Explore, connect with others,
                                    and find new perspectives or reaffirm your path. Curious? Sign in or join us to delve deeper into the mysteries of Tarot.
                                </p>
                                {!user && (
                                    <div className={cardstyles.createAccountButtonContainer}>
                                        <CreateAccountButton />
                                    </div>
                                )}
                                <Image src="/landing/semisun.png" alt="" width={320} height={140} className={`${cardstyles.sunImage} ${cardstyles.rotated}`} />
                            </div>
                        </div>

                        <div className={`${cardstyles.flexBlock} ${cardstyles.columnCenter}`}>
                            {!isLoading && collectiveCard ? (
                                <div className={cardstyles.tarotCardContainer}>
                                    <div className={cardstyles.tarotCardMain}>
                                        <Image
                                            src={getImageSrc(collectiveCard)}
                                            alt={collectiveCard.title}
                                            layout="responsive"
                                            width={300}
                                            height={500}
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div className={styles.defaultLoader} />
                            )}
                        </div>

                        <div className={`${cardstyles.flexBlock} ${cardstyles.columnRight}`}>
                            {collectiveCard && (
                                <>
                                    <h2 className={cardstyles.columnsubheader}>Interpretation</h2>
                                    <h2 className={cardstyles.cardtitle}>{collectiveCard.title} ({collectiveCard.arcana} arcana)</h2>
                                    <p>{collectiveCard.interpretation}</p>
                                </>
                            )}
                        </div>
                    </div>
                </div>
                {user?.isEmailVerified === false && <ValidateCtaToast showOnLoad={true} />}
                <div className={cardstyles.closeButtonContainer}>
                    <CustomButton type='close' onClick={() => router.push('/')}>
                        Close
                    </CustomButton>
                </div>
            </div>
        </PubLayout>
    );
};

export default CommunityPage;
