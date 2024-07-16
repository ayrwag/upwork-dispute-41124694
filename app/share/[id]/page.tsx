// app/reading/[id]/page.tsx
'use client';
import React, {useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import Head from 'next/head';
import { Reading, Layout, ReadingStage, SharedReading } from '../../types';
import styles from '../../components/styles/Share.module.css';
import { useUserStore } from '../../store/userStore';
import { BreadcrumbComponent } from '../../components/BreadcrumbComponent';
import CustomButton from '@/app/components/CustomButton';
import PubLayout from '../../components/PubLayout';
import TopStatusBar from '../../components/TopStatusBar';
import LogoComponent from '../../components/statusbar/LogoComponent';
import LoginOrSignup from '../../components/LoginOrSignup';
import { differenceInHours } from 'date-fns';
import CreateAccountButton from '@/app/components/CreateAccountButton';
import LeftPanel from '@/app/components/sharedreadingcomponents/LeftPanel';
import RightPanel from '@/app/components/sharedreadingcomponents/RightPanel';
import FullWidthSection from '@/app/components/sharedreadingcomponents/FullWidthSection';

const SharedReadingDisplayPage: React.FC<{ params: { id: string } }> = ({ params }) => {
    const [reading, setReading] = useState<Reading | null>(null);
    const [layout, setLayout] = useState<Layout | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [firstCardImage, setFirstCardImage] = useState<string>('');
    const [referralCode, setReferralCode] = useState<string>('');
    const router = useRouter();
    const [cardCount, setCardCount] = useState(0);
    const user = useUserStore((state) => state.user);
    const [isGeneric, setIsGeneric] = useState(false);
    const [sharedReading, setSharedReading] = useState<SharedReading | null>(null);

    useEffect(() => {
        const fetchReadingAndLayout = async () => {
            let isVisit = false;
            try {
                let url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/shared/${params.id}`;
                const readingResponse = await axios.get(url);
                if (readingResponse) {
                    setReading(readingResponse.data.reading);
                    setReferralCode(readingResponse.data.referralcode);
                    const sharedReading = {
                        sharedreadingkey: readingResponse.data.sharedreadingkey,
                        readingid: readingResponse.data.readingid,
                        cardcount: readingResponse.data.cardcount,
                        isinterpretationshown: readingResponse.data.isinterpretationshown,
                        isusernameshown: readingResponse.data.isusernameshown,
                        isshared: readingResponse.data.isshared,
                        folder: readingResponse.data.folder,
                        imagewidth: readingResponse.data.imagewidth,
                        imageheight: readingResponse.data.imageheight,
                        imageurl: readingResponse.data.imageurl,
                        createdat: readingResponse.data.createdat
                    };
                    setSharedReading(sharedReading);

                    let myCardCount = 0;
                    readingResponse.data.reading.readingstages.forEach((readingStage: ReadingStage) => {
                        myCardCount += readingStage.cardDetails.length;
                    });
                    setCardCount(myCardCount);

                    if (readingResponse.data.reading.readingstages.length > 0 && readingResponse.data.reading.readingstages[0].cardDetails.length > 0) {
                        setFirstCardImage(`/decks/${readingResponse.data.folder}/${readingResponse.data.reading.readingstages[0].cardDetails[0].cardImageLink}`);
                    }

                    if (differenceInHours(new Date(), new Date(sharedReading.createdat)) <= 36) {
                        isVisit = true;
                    }
                }
                url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts/shared/${readingResponse.data.reading.layoutid}`;
                const layoutResponse = await axios.get(url);
                setLayout(layoutResponse.data);
            } catch (error) {
                setIsGeneric(true);
            } finally {
                setIsLoading(false);
            }
            if (isVisit) {
                try {
                    const payload = JSON.stringify({
                        sharedreadingkey: params.id
                    });
                    await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/visitor`, payload, {
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    });
                } catch (_) {
                    // do nothing
                }
            }
        };
        fetchReadingAndLayout();
    }, [params.id]);

    return (
        <PubLayout>
            <Head>
                <title>Check out my reading on Atmospheric Arcana!&tm;</title>
                <meta property="og:title" content="Check out my reading on Atmospheric Arcana!&tm;" />
                <meta property="og:description" content="I just had a Tarot reading on Atmospheric Arcana&tm;. Click to see the details!" />
                {!isLoading && (
                    <>
                        <meta property="og:image" content={firstCardImage} />
                        <meta property="og:url" content={`${window.location.origin}/share/${params.id}`} />
                    </>
                )}
                <meta property="og:type" content="website" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Check out my reading on Atmospheric Arcana!&tm;" />
                <meta name="twitter:description" content="I just had a Tarot reading on Atmospheric Arcana&tm;. Click to see the details!" />
                {!isLoading && (
                    <>
                        <meta name="twitter:image" content={firstCardImage} />
                        <meta name="twitter:url" content={`${window.location.origin}/share/${params.id}`} />
                    </>
                )}
            </Head>
            <BreadcrumbComponent location="Shared!" />
            {user ? (
                <TopStatusBar />
            ) : (
                <>
                    <div className={styles.statusBar}>
                        <LogoComponent />
                    </div>
                    <div className={styles.loginSignupContainer}>
                        <LoginOrSignup />
                    </div>
                </>
            )}
            <div className={styles.contentContainer}>
                <div className={styles.content}>
                    <h1>Shared Reading</h1>
                    <p className={styles.narrow}>Atmospheric Arcana merges the classic Tarot with weather phenomena for a unique reading experience. Our innovative approach provides personalized 
                        insights and daily guidance. Explore various Tarot spreads, track your readings, and connect through shared experiences. Join us for an 
                        enlightening journey that combines Tarot with the natural world.</p>
                    {!user && (
                        <div className={styles.createAccountButtonContainer}>
                            <CreateAccountButton />
                            {referralCode && (
                                <p>This reading shared by a member with referral code {referralCode} </p>
                            )}
                        </div>
                    )}
                </div>
                <LeftPanel isLoading={isLoading} isGeneric={isGeneric} reading={reading} layout={layout} sharedReading={sharedReading} />
                <RightPanel isLoading={isLoading} isGeneric={isGeneric} reading={reading} layout={layout} sharedReading={sharedReading} />
                <FullWidthSection isLoading={isLoading} isGeneric={isGeneric} reading={reading} layout={layout} sharedReading={sharedReading} />
            </div>
            <CustomButton type='close' onClick={() => router.push('/')}>
                Close
            </CustomButton>
        </PubLayout>
    );
};

export default SharedReadingDisplayPage;
