'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { Reading, Layout, ReadingStage } from '../types';
import Image from 'next/image';
import { useUserStore } from '../store/userStore';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import AALayoutNew from '../components/AALayoutNew';
import TopStatusBarNew from '../components/TopStatusBarNew';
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
        setIsLoading(false);
    }, [token, router]);

    useEffect(() => {
        if (isLoading) return;
        if (!user) {
            router.push('/');
        }
    }, [isLoading, user, router]);

    return (
        <AALayoutNew>
            <BreadcrumbComponent location="Share Reading" />
            {user ? (
                <TopStatusBarNew />
            ) : (
                <>
                    <div className="flex items-center justify-between p-4 bg-white/10 backdrop-blur-sm">
                        <LogoComponent />
                        <LoginOrSignup />
                    </div>
                </>
            )}
            {isLoading && (
                <div>Loading...</div>
            )}
            <div className="w-full">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-800 mb-6">Share Your Reading</h1>
                </div>
            </div>
            {reading && layout && (
                <main className="w-full">
                    <section className="text-lg leading-loose mb-6">
                        <h2 className="text-2xl font-bold">{layout.name}</h2>
                        <p>{layout.description}</p>
                        <p>Reading date/time: {new Date(reading.timestamputc).toLocaleString()}</p>
                    </section>
                    <section className="mb-4">
                        <label className="flex items-center space-x-2">
                            <input 
                                type="checkbox" 
                                checked={isShared} 
                                onChange={() => setIsShared(!isShared)} 
                                className="w-4 h-4 text-blue-600"
                            />
                            <span>Share this reading</span>
                        </label>
                    </section>
                    {isShared && (
                        <>
                            <section className="mb-4">
                                <label className="flex items-center space-x-2">
                                    <input 
                                        type="checkbox" 
                                        checked={includeInterpretation} 
                                        onChange={() => setIncludeInterpretation(!includeInterpretation)} 
                                        className="w-4 h-4 text-blue-600"
                                    />
                                    <span>Include interpretation</span>
                                </label>
                            </section>
                            <section className="mb-4">
                                <label className="flex items-center space-x-2">
                                    <input 
                                        type="checkbox" 
                                        checked={shareAllCards} 
                                        onChange={() => setShareAllCards(!shareAllCards)} 
                                        className="w-4 h-4 text-blue-600"
                                    />
                                    <span>Share all cards</span>
                                </label>
                            </section>
                            <section className="flex flex-wrap justify-center items-center gap-4 mb-6">
                                {reading.readingstages.flatMap(stage => 
                                    stage.cardDetails.map((card, index) => (
                                        (!shareAllCards && index > 0) ? null : (
                                            <div key={card.cardId} className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                                                <Image 
                                                    src={`/decks/${reading.folder}/${card.cardImageLink}`} 
                                                    alt={card.cardName} 
                                                    className="rounded shadow-lg" 
                                                    width={reading.cardwidth / 3}
                                                    height={reading.cardheight / 3}
                                                />
                                                <p className="text-center mt-1 text-sm">{card.cardName}</p>
                                            </div>
                                        )
                                    ))
                                )}
                            </section>
                            {includeInterpretation && reading.readingstages.map(stage => stage.interpretation.interpretation && (
                                <div key={stage.readingstageid} className="mt-4 p-4 bg-white/20 backdrop-blur-sm rounded-lg mb-4">
                                    <h2 className="text-xl font-semibold">Interpretation for Stage {stage.position}</h2>
                                    <p>{stage.interpretation.interpretation}</p>
                                    {stage.interpretation.keywords && (
                                        <p className="mt-2"><strong>Keywords:</strong> {stage.interpretation.keywords}</p>
                                    )}
                                </div>
                            ))}
                            <div className="mt-4 p-4 bg-white/20 backdrop-blur-sm rounded-lg">
                                <p className="font-semibold">Share Link:</p>
                                <a href={`/share/${reading.readingid}`} className="text-blue-600 hover:text-blue-800 break-all">
                                    {typeof window !== 'undefined' ? `${window.location.origin}/share/${reading.readingid}` : ''}
                                </a>
                            </div>
                        </>
                    )}
                </main>
            )}
        </AALayoutNew>
    );
};

export default SharePage;
