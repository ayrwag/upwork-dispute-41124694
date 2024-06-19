// app/reading/[id]/page.tsx
'use client';
import React, {useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { Reading, Layout, ReadingStage, SharedReading } from '../../types';
import Image from 'next/image';
import styles from '../../components/AALayout.module.css';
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
            <BreadcrumbComponent location="Shared!" />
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
            <div className={styles.contentContainer}>
                <div className={styles.content}>
                    <h1>Shared Reading</h1>
                    {isLoading ? (
                        <div>Loading...</div>
                    ) : (
                        <>
                            {isGeneric || !reading || !layout || !sharedReading ? (
                                <main className="flex">
                                    <div style={{ paddingBottom: '11vh' }}>
                                        <section className="text-lg">
                                            <h2 className="text-2xl font-bold">Reading not found</h2>
                                            <p>
                                                I couldn&apos;t find that reading. Here is a sample of what you might find on Atmospheric Arcana.
                                            </p>
                                            <section className="flex flex-wrap justify-center items-center">
                                                {[
                                                    { name: 'The Fool', file: 'fool.jpg' },
                                                    { name: 'Ace of Cups', file: 'cups01.jpg' },
                                                    { name: 'The Magician', file: 'magician.jpg' },
                                                    { name: 'Six of Swords', file: 'swords06.jpg' },
                                                    { name: 'Ten of Pentacles', file: 'pents10.jpg' }
                                                ].map((card, index) => (
                                                    <div key={index} className="p-2">
                                                        <Image
                                                            src={`/decks/riderwaite/${card.file}`}
                                                            alt={card.name}
                                                            className="rounded shadow-lg"
                                                            width={200}
                                                            height={300}
                                                        />
                                                        <p className="text-center mt-1">{card.name}</p>
                                                    </div>
                                                ))}
                                            </section>
                                            <section className="mt-8 p-4 bg-blue-100 rounded">
                                                <h2 className="text-xl font-semibold">Interpretation for Example Reading</h2>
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
                                        </section>
                                    </div>
                                </main>
                            ) : (
                                <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                                    <section className="text-lg leading-loose">
                                        <h2 className="text-2xl font-bold">{layout.name}</h2>
                                        <p>{layout.description}</p>
                                        <p>Reading date/time: {new Date(reading.timestamputc).toLocaleString()}</p>
                                    </section>
                                    <section className="flex flex-wrap justify-center items-center">
                                        {reading.readingstages.flatMap((stage) =>
                                            stage.cardDetails.map((card) => (
                                                <div key={card.cardId} className="p-2">
                                                    <Image
                                                        src={`/decks/${sharedReading.folder}/${card.cardImageLink}`}
                                                        alt={card.cardName}
                                                        className="rounded shadow-lg"
                                                        width={cardCount < 4 ? sharedReading.imagewidth / 2 : sharedReading.imagewidth / 3}
                                                        height={cardCount < 4 ? sharedReading.imageheight / 2 : sharedReading.imageheight / 3}
                                                    />
                                                    <p className="text-center mt-1">{card.cardName}</p>
                                                </div>
                                            ))
                                        )}
                                    </section>
                                    {reading.readingstages.map((stage) => (
                                        stage.interpretation && stage.interpretation.interpretation && (
                                            <div key={stage.readingstageid} className="mt-4 p-4 bg-blue-100 rounded">
                                                <h2 className="text-xl font-semibold">Interpretation for Stage {stage.position}</h2>
                                                <p>{stage.interpretation.interpretation}</p>
                                                {stage.interpretation.keywords && (
                                                    <p className="mt-2"><strong>Keywords:</strong> {getDisplayKeywords(stage.interpretation.keywords)}</p>
                                                )}
                                            </div>
                                        )
                                    ))}
                                </main>
                            )}
                        </>
                    )}
                </div>
            </div>
            <CustomButton type='close' onClick={() => router.push('/')}>
                Close
            </CustomButton>
        </PubLayout>
    );
};

export default SharedReadingDisplayPage;
