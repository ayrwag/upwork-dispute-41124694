// app/reading/[id]/page.tsx
'use client';
import React, {useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import Head from 'next/head';
import { Reading, Layout, ReadingStage, SharedReading } from '../../types';
import Image from 'next/image';
import styles from '../../components/styles/Share.module.css';
import { useUserStore } from '../../store/userStore';
import { BreadcrumbComponent } from '../../components/BreadcrumbComponent';
import CustomButton from '@/app/components/CustomButton';
import PubLayout from '../../components/PubLayout';
import TopStatusBar from '../../components/TopStatusBar';
import LogoComponent from '../../components/statusbar/LogoComponent';
import LoginOrSignup from '../../components/LoginOrSignup';
import { differenceInHours } from 'date-fns';

interface PageProps {
    id: string;
}

const getDisplayKeywords = (keywords: string | undefined) => {
    const keywordList = keywords ? keywords.split(", ") : [];
    const halfKeywords = keywordList.slice(0, Math.floor(keywordList.length / 2)).join(", ");
    const result = halfKeywords ? halfKeywords : '';
    return result;
};

const SharedReadingDisplayPage: React.FC<{ params: { id: string } }> = ({ params }) => {
    const [reading, setReading] = useState<Reading | null>(null);
    const [layout, setLayout] = useState<Layout | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [firstCardImage, setFirstCardImage] = useState<string>('');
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
    }, [params.id, router]);

    return (
        <PubLayout>
            <Head>
                <title>Check out my reading on Atmospheric Arcana!&tm;</title>
                <meta property="og:title" content="Check out my reading on Atmospheric Arcana!&tm;" />
                <meta property="og:description" content="I just had a Tarot reading on Atmospheric Arcana&tm;. Click to see the details!" />
                <meta property="og:image" content={firstCardImage} />
                <meta property="og:url" content={`${window.location.origin}/share/${params.id}`} />
                <meta property="og:type" content="website" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Check out my reading on Atmospheric Arcana!&tm;" />
                <meta name="twitter:description" content="I just had a Tarot reading on Atmospheric Arcana&tm;. Click to see the details!" />
                <meta name="twitter:image" content={firstCardImage} />
                <meta name="twitter:url" content={`${window.location.origin}/share/${params.id}`} />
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
                </div>
                <div className={styles.leftPanel}>
                    {isLoading ? (
                    <div>Loading...</div>
                    ) : (
                    <>
                        {isGeneric || !reading || !layout || !sharedReading ? (
                            <>
                                <div className={styles.fullWidthSection}>
                                    <h2 className={styles.stageTitle}>Reading not found</h2>
                                    <p className={styles.infoText}>
                                        I couldn&apos;t find that reading. Here is a sample of what you might find on Atmospheric Arcana.
                                    </p>
                                </div>
                                <div className={styles.layoutContainer}>
                                    <div className={styles.imageContainer}>
                                    <Image
                                        src='/clouds/cloudyback.png'
                                        alt=''
                                        priority
                                        fill
                                        className={styles.responsiveImage}
                                        z-index={1}
                                    />
                                    <div className={styles.imageOverlay}>
                                        <Image src={`/layouts/do.png`} alt='Sample Daily Outlook' width={242} height={146} />
                                    </div>
                                    </div>
                                    <p className={styles.layoutTitle}>This spread is: Sample Daily Outlook</p>
                                </div>
                            </>
                        ) : (
                    <div className={styles.layoutContainer}>
                        <div className={styles.imageContainer}>
                            <Image
                                src='/clouds/cloudyback.png'
                                alt=''
                                priority
                                fill
                                className={styles.responsiveImage}
                                z-index={1}
                            />
                            <div className={styles.imageOverlay}>
                                <Image src={`/layouts/${layout?.thumbnail}`} alt={layout!.name} width={242} height={146} />
                            </div>
                        </div>
                        <p className={styles.layoutTitle}>This spread is: {layout?.name}</p>
                        <p className={styles.layoutSubtitle}>Reading date/time: {reading ? new Date(reading.timestamputc).toLocaleString() : ''}</p>
                    </div>
                    )}
                </>
                )}
                </div>
                <div className={styles.rightPanel}>
                    {isLoading ? (
                        <div>Loading...</div>
                    ) : (
                        <>
                            {isGeneric || !reading || !layout || !sharedReading ? (
                                <main className={styles.flexGrowContainer}>
                                    <div>
                                        <section className={styles.flexSection}>
                                            <section className={styles.flexSection}>
                                                {[
                                                    { name: 'The Fool', file: 'fool.jpg' },
                                                    { name: 'Ace of Cups', file: 'cups01.jpg' },
                                                    { name: 'The Magician', file: 'magician.jpg' },
                                                    { name: 'Six of Swords', file: 'swords06.jpg' },
                                                    { name: 'Ten of Pentacles', file: 'pents10.jpg' }
                                                ].map((card, index) => (
                                                    <div key={index} className={styles.cardItem}>
                                                        <Image
                                                            src={`/decks/riderwaite/${card.file}`}
                                                            alt={card.name}
                                                            className={styles.cardImage}
                                                            width={150}
                                                            height={250}
                                                        />
                                                        <p className={styles.cardName}>{card.name}</p>
                                                    </div>
                                                ))}
                                            </section>
                                        </section>
                                    </div>
                                </main>
                            ) : (
                                <main className={styles.flexGrowContainer}>
                                    <section className={styles.flexSection}>
                                        {reading.readingstages.flatMap((stage) =>
                                            stage.cardDetails.map((card) => (
                                                <div key={card.cardId} className={styles.cardItem}>
                                                    <Image
                                                        src={`/decks/${sharedReading.folder}/${card.cardImageLink}`}
                                                        alt={card.cardName}
                                                        className={styles.cardImage}
                                                        width={cardCount < 4 ? sharedReading.imagewidth / 2 : sharedReading.imagewidth / 3}
                                                        height={cardCount < 4 ? sharedReading.imageheight / 2 : sharedReading.imageheight / 3}
                                                    />
                                                    <p className={styles.cardName}>{card.cardName}</p>
                                                </div>
                                            ))
                                        )}
                                    </section>
                    </main>
                    )}
                </>
                )}
            </div>
            {isGeneric || !reading || !layout || !sharedReading ? (
                <div className={styles.fullWidthSection}>
                    <section className={styles.stageContainer}>
                        <h2 className={styles.stageTitle}>Sample Interpretation</h2>
                        <p>
                            Today, embrace the spirit of <strong>The Fool</strong>, stepping forward with the optimism of a clear, sunny morning. This card
                            encourages you to take a leap of faith into new experiences with a heart full of spontaneity and innocence. Like the first light of
                            dawn, let fresh opportunities illuminate your path, inviting you to explore uncharted territories in your personal or professional
                            life.
                        </p>
                        <p>
                            As you embark on this journey, carry with you the emotional richness of the <strong>Ace of Cups</strong>. Let your intuition be
                            your compass, guiding you through the emotional landscapes you encounter today. Imagine each interaction as a gentle rain,
                            nourishing your spiritual garden and helping new relationships blossom.
                        </p>
                        <p>
                            Channel <strong>The Magician</strong>&apos;s mastery, transforming your ideas into reality with skill and confidence. Today is a
                            day for making things happen, much like a brisk wind that clears the skies for a brighter tomorrow.
                        </p>
                        <p>Keywords: New beginnings, intuition, transformation</p>
                    </section>
                </div>
            ) : (
                <div className={styles.fullWidthSection}>
                    {reading && !isGeneric && (
                    <>
                                    {reading.readingstages.map((stage) => (
                                        stage.interpretation && stage.interpretation.interpretation && (
                                            <div key={stage.readingstageid} className={styles.stageContainer}>
                                                <h2 className={styles.stageTitle}>Interpretation for Stage {stage.position}</h2>
                                                <p>{stage.interpretation.interpretation}</p>
                                                {stage.interpretation.keywords && (
                                                    <p className={styles.stageKeywords}><strong>Keywords:</strong> {getDisplayKeywords(stage.interpretation.keywords)}</p>
                                                )}
                                            </div>
                                        )
                                    ))}
                        </>
                    )}
                </div>
            )}
            </div>
            <CustomButton type='close' onClick={() => router.push('/')}>
                Close
            </CustomButton>
        </PubLayout>
    );
};

export default SharedReadingDisplayPage;
