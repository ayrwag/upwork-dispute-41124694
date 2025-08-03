// app/components/DailyOutlookFormNew.tsx
'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Reading, Layout } from '../../types';
import { useRouter } from 'next/navigation';
import CostBadgeComponent from './CostBadgeComponent';
import { useUserStore } from '../../store/userStore';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';
import styles from './DailyOutlookForm.module.css';
import DeckBack from '../../../public/decks/riderwaite/cardback.png';
import Image from 'next/image';
import CustomButton from '../CustomButton';
import Link from 'next/link';

interface FormComponentProps {
    onFormSubmit: (data: Reading) => void;
    layout: Layout | null;
    reading: Reading | null;
};

const FormComponent: React.FC<FormComponentProps> = ({ onFormSubmit, layout, reading }) => {
    const [formState, setFormState] = useState({ coins: 0 });
    const router = useRouter();
    const { user, coins } = useUserStore(state => ({ user: state.user, coins: state.coins }));
    const token = useAuthConfig();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!reading) {
            const isDOSubmitting = localStorage.getItem('isDOSubmitting');
            if (isDOSubmitting) return;
            localStorage.setItem('isDOSubmitting', 'true');
            try {
                const headers = createAuthHeaders(token);
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings`,
                    {
                        userId: user?.userId,
                        deckId: 2,
                        coins: formState.coins,
                        layoutId: 4
                    },
                    headers
                );
                const newReading: Reading = {
                    ...response.data.reading,
                };
                onFormSubmit(newReading);
            } catch (error) {
                console.error('Error creating reading:', error);
                router.push('/error');
            } finally {
                localStorage.removeItem('isDOSubmitting');
            }
        } else {
            onFormSubmit(reading);
        }
    };

    const isMember = user?.roleName === 'Member';

    useEffect(() => {
        return () => {
            localStorage.removeItem('isDOSubmitting');
        };
    }, []);

    const getButtonText = () => {
        if (!reading) return "Let's Go!";
        const fourthStage = reading.readingstages?.find(stage => stage.position === 4);
        if (fourthStage) {
            if (fourthStage.interpretation?.status === 'Complete') {
                return "Review today's completed Daily Outlook";
            } else {
                return "Resume today's Daily Outlook";
            }
        } else {
            return "Resume today's Daily Outlook";
        }
    };

    return (
        <div className={styles.container}>
            <div style={{transform: 'translateY(-4vh)'}}>
                <CustomButton
                    onClick={() => router.push('/reading')}
                    buttonText="View Reading History"
                    overrideStyles={{ marginBottom: '2vh', width: '13vw' }}
                />
            </div>
            <div className={styles.boxContainer}>
                <div className={styles.leftBox}>
                    <Image 
                        src='/clouds/cloudyback.png' 
                        alt='Background' 
                        fill
                        className={styles.backgroundImage} 
                        sizes="(max-width: 600px) 100vw, 
                               (max-width: 1200px) 100vw, 
                               100vw"
                    />
                    <div className={styles.cardsContainer}>
                        {[...Array(7)].map((_, index) => (
                        <div key={index} className={`${styles.card} ${styles[`card${index + 1}`]}`}>
                            <Image src={DeckBack} alt="Card Back" className={styles.cardImage} />
                        </div>
                        ))}
                    </div>
                </div>
                <div className={styles.rightBox}>
                    <h1>Welcome to the Daily Outlook!</h1>
                    <p>Embark on a journey of insight with your daily guide to wisdom and encouragement. 
                    Every day holds a unique potential for growth, understanding, and inspiration. 
                    Here, amidst the ever-changing skies of life, we offer you a beacon of light — 
                    a momentary pause to reflect, recharge, and realign with your inner compass. 
                    Let the Daily Outlook be your personal guide through the mysteries and marvels 
                    that each new day brings.
                    </p>
                    <CustomButton
                        onClick={() => router.push('/readingtour')}
                        buttonText="Need a quick tour?"
                        overrideStyles={{ marginBottom: '2vh', width: 'auto' }}
                    />
                    {isMember ? (
                        <p className="text-muted">
                        As a valued member, you receive <strong className="font-semibold">1 free card and its interpretation daily</strong>. 
                        Feeling curious for more insight? Expand your daily reading to <strong className="font-semibold">3 cards at no extra cost</strong>. 
                        For those seeking comprehensive guidance, you have the option to use coins to explore a full spread of up to <strong className="font-semibold">7 cards</strong>.
                        </p>
                    ) : (
                        <p className="text-muted">
                        Welcome to your daily dose of insight. Each day, you are invited to receive <strong className="font-semibold">1 free card and its interpretation</strong>. 
                        Intrigued by what you find? Use coins to expand your reading up to <strong className="font-semibold">7 cards</strong>, choosing to stop and 
                        receive your interpretation after 3, 5, or the full 7 cards.
                        </p>
                    )}
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <p><strong className="font-semibold">You have {coins} coins</strong></p>&nbsp;
                            <br />
                            <CustomButton
                                buttonText={getButtonText()}
                                showCostBadge={false}
                                cost={0}
                                userCoins={coins}
                                type='submit'
                            />
                            {getButtonText() === 'Let\'s Go!' && (
                                <CostBadgeComponent cost={0} coins={0} />
                            )}
                        </div>
                    </form>
                </div>
            </div>
            <CustomButton type='close' onClick={() => router.push('/')}>
                Close
            </CustomButton>
        </div>
    );
};

export default FormComponent;
