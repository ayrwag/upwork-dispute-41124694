// app/share/[id]/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import Head from 'next/head';
import { Reading, Layout, SharedReading } from '@/app/types';
import styles from '../../components/styles/Share.module.css';
import { useUserStore } from '../../store/userStore';
import { useDeviceType } from '../../hooks/useDeviceType';
import { BreadcrumbComponent } from '@/app/components/BreadcrumbComponent';
import PubLayout from '../../components/PubLayout';
import TopStatusBar from '@/app/components/TopStatusBar';
import LogoComponent from '@/app/components/statusbar/LogoComponent';
import LoginOrSignup from '@/app/components/LoginOrSignup';
import SharedReadingDesktop from '@/app/components/SharedReadingDesktop';
import SharedReadingMobile from '@/app/components/SharedReadingMobile';
import getSampleReading from '@/app/components/sampleReadingObject';
import { sampleLayout } from '@/app/components/sampleLayout';
import CustomButton from '@/app/components/CustomButton';

const SharedReadingDisplayPage: React.FC = () => {
    const params = useParams();
    const id = params.id as string;
    const [reading, setReading] = useState<Reading | null>(null);
    const [layout, setLayout] = useState<Layout | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [firstCardImage, setFirstCardImage] = useState<string>('');
    const [referralCode, setReferralCode] = useState<string>('');
    const [isGeneric, setIsGeneric] = useState<boolean>(false);
    const [sharedReading, setSharedReading] = useState<SharedReading | null>(null);
    
    const router = useRouter();
    const user = useUserStore((state) => state.user);
    const deviceType = useDeviceType();

    useEffect(() => {
        const fetchReadingAndLayout = async () => {
            try {
                let url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/shared/${id}`;
                const readingResponse = await axios.get(url);
                if (readingResponse) {
                    const data = readingResponse.data;
                    setReading(data.reading);
                    setReferralCode(data.referralcode);
                    
                    if (data.reading.readingstages.length > 0 && 
                        data.reading.readingstages[0].cardDetails.length > 0) {
                        setFirstCardImage(`/decks/${data.folder}/${data.reading.readingstages[0].cardDetails[0].cardImageLink}`);
                    }

                    const sharedReadingData = {
                        sharedreadingkey: data.sharedreadingkey,
                        readingid: data.readingid,
                        cardcount: data.cardcount,
                        isinterpretationshown: data.isinterpretationshown,
                        isusernameshown: data.isusernameshown,
                        isshared: data.isshared,
                        folder: data.folder,
                        imagewidth: data.imagewidth,
                        imageheight: data.imageheight,
                        imageurl: data.imageurl,
                        createdat: data.createdat,
                    };
                    setSharedReading(sharedReadingData);

                    // Fetch layout data
                    const layoutUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts/shared/${data.reading.layoutid}`;
                    const layoutResponse = await axios.get(layoutUrl);
                    setLayout(layoutResponse.data);
                }
            } catch (error) {
                setIsGeneric(true);
                const sampleReading = getSampleReading();
                setReading(sampleReading);
                setLayout(sampleLayout);
                setSharedReading({
                    sharedreadingkey: 'sample-key',
                    readingid: parseInt(sampleReading.readingid, 10),
                    cardcount: sampleReading.readingstages.length,
                    isinterpretationshown: true,
                    isusernameshown: false,
                    isshared: true,
                    folder: 'riderwaite',
                    imagewidth: 300,
                    imageheight: 500,
                    imageurl: '',
                    createdat: new Date().toISOString(),
                });
            } finally {
                setIsLoading(false);
            }
        };

        fetchReadingAndLayout();
    }, [id]);

    return (
        <PubLayout>
            <Head>
                <title>Check out my reading on Atmospheric Arcana!™</title>
                <meta property="og:title" content="Check out my reading on Atmospheric Arcana!™" />
                <meta property="og:description" content="I just had a Tarot reading on Atmospheric Arcana™. Click to see the details!" />
                {!isLoading && firstCardImage && (
                    <>
                        <meta property="og:image" content={firstCardImage} />
                        <meta property="og:url" content={`${window.location.origin}/share/${id}`} />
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

            {deviceType === 'mobile' ? (
                <SharedReadingMobile
                    reading={reading}
                    layout={layout}
                    sharedReading={sharedReading}
                    isLoading={isLoading}
                    isGeneric={isGeneric}
                    referralCode={referralCode}
                />
            ) : (
                <SharedReadingDesktop
                    reading={reading}
                    layout={layout}
                    sharedReading={sharedReading}
                    isLoading={isLoading}
                    isGeneric={isGeneric}
                    referralCode={referralCode}
                />
            )}
            <CustomButton type='close' onClick={() => user ? router.back() : router.push('/')}>
                Close
            </CustomButton>
        </PubLayout>
    );
};

export default SharedReadingDisplayPage;
