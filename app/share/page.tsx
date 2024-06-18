'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios, { AxiosRequestConfig } from 'axios';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '../../lib/utils';
import { Reading, Layout, ReadingStage } from '../types';
import Image from 'next/image';
import styles from '../components/AALayout.module.css'
import { useUserStore } from '../store/userStore';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import CustomButton from '@/app/components/CustomButton';
import PubLayout from '../components/PubLayout';
import TopStatusBar from '../components/TopStatusBar';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';

const SharePage: React.FC = () => {
    const [reading, setReading] = useState<Reading | null>(null);
    const [layout, setLayout] = useState<Layout | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const token = useAuthConfig();
    const [includeInterpretation, setIncludeInterpretation] = useState(true);
    const [shareAllCards, setShareAllCards] = useState(true);
    const [isShared, setIsShared] = useState(false);
    const user = useUserStore((state) => state.user);

    useEffect(() => {
        if (!token || token === 'invalid token') return;
        setIsLoading(false);
    }, [token, router]);

    return (
        <PubLayout>
            <BreadcrumbComponent location="Share Reading" />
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
            {isLoading && (
                <div>Loading...</div>
            )}
            <div className={styles.contentContainer}>
                <div className={styles.content}>
                    <h1>Share Your Reading</h1>
                </div>
            </div>
            {reading && layout && (
                <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <section className="text-lg leading-loose">
                        <h2 className="text-2xl font-bold">{layout.name}</h2>
                        <p>{layout.description}</p>
                        <p>Reading date/time: {new Date(reading.timestamputc).toLocaleString()}</p>
                    </section>
                    <section className="mb-4">
                        <label>
                            <input 
                                type="checkbox" 
                                checked={isShared} 
                                onChange={() => setIsShared(!isShared)} 
                            />
                            Share this reading
                        </label>
                    </section>
                    {isShared && (
                        <>
                            <section className="mb-4">
                                <label>
                                    <input 
                                        type="checkbox" 
                                        checked={includeInterpretation} 
                                        onChange={() => setIncludeInterpretation(!includeInterpretation)} 
                                    />
                                    Include interpretation
                                </label>
                            </section>
                            <section className="mb-4">
                                <label>
                                    <input 
                                        type="checkbox" 
                                        checked={shareAllCards} 
                                        onChange={() => setShareAllCards(!shareAllCards)} 
                                    />
                                    Share all cards
                                </label>
                            </section>
                            <section className="flex flex-wrap justify-center items-center">
                                {reading.readingstages.flatMap(stage => 
                                    stage.cardDetails.map((card, index) => (
                                        (!shareAllCards && index > 0) ? null : (
                                            <div key={card.cardId} className="p-2">
                                                <Image 
                                                    src={`/decks/${reading.folder}/${card.cardImageLink}`} 
                                                    alt={card.cardName} 
                                                    className="rounded shadow-lg" 
                                                    width={reading.cardwidth / 3}
                                                    height={reading.cardheight / 3}
                                                />
                                                <p className="text-center mt-1">{card.cardName}</p>
                                            </div>
                                        )
                                    ))
                                )}
                            </section>
                            {includeInterpretation && reading.readingstages.map(stage => stage.interpretation.interpretation && (
                                <div key={stage.readingstageid} className="mt-4 p-4 bg-blue-100 rounded">
                                    <h2 className="text-xl font-semibold">Interpretation for Stage {stage.position}</h2>
                                    <p>{stage.interpretation.interpretation}</p>
                                    {stage.interpretation.keywords && (
                                        <p className="mt-2"><strong>Keywords:</strong>getDisplayKeywords(stage.interpretation.keywords)</p>
                                    )}
                                </div>
                            ))}
                            <div className="mt-4">
                                <p>Share Link: <a href={`/share/${reading.readingid}`}>{window.location.origin}/share/{reading.readingid}</a></p>
                            </div>
                        </>
                    )}
                    <CustomButton type='close' onClick={() => router.back()}>
                        Close
                    </CustomButton>
                </main>
            )}
        </PubLayout>
    );
};

export default SharePage;
