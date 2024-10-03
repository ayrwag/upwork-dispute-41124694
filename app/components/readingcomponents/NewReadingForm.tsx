// app/components/readingcomponents/NewReadingForm.tsx
'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Reading } from '../../types';
import LayoutSelectorComponent from './LayoutSelectorComponent';
import { useUserStore } from '../../store/userStore';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';
import { useRouter } from 'next/navigation';
import InsufficientCoinsAlert from '../purchasecomponents/InsufficientCoinsAlert';
import CustomButton from '../CustomButton';
import { useDeviceType } from '../../hooks/useDeviceType';
import styles from './NewReadingForm.module.css';
import Link from 'next/link';

interface FormComponentProps {
    onFormSubmit: (data: Reading | null) => void;
};

const FormComponent: React.FC<FormComponentProps> = ({ onFormSubmit }) => {
    const user = useUserStore((state) => state.user);
    const { fetchCoins } = useUserStore();
    const [newReading, setNewReading] = useState<Reading | null>(null);
    const [showInsufficientCoinsAlert, setShowInsufficientCoinsAlert] = useState(false);
    const [error, setError] = useState('');
    const token = useAuthConfig();
    const router = useRouter();
    const deviceType = useDeviceType();
    const [showFullText, setShowFullText] = useState(false);

    useEffect(() => {
        setShowFullText(deviceType !== 'mobile');
    }, [deviceType]);

    const handleStartReading = async (layoutId: number) => {
        if (!user) {
            onFormSubmit(null);
            return;
        }
        try {
            const headers = createAuthHeaders(token);
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings`,
                {
                    userId: user?.userId,
                    deckId: 2,
                    layoutId: layoutId,
                },
                headers
            );
            const newReading: Reading = {
                ...response.data.reading
            };
            fetchCoins();
            setNewReading(newReading);
            onFormSubmit(newReading);
        } catch (error: unknown) {
            console.error('Error creating reading:', error);
            if (axios.isAxiosError(error)) {
                if (error.response?.status === 409) {
                    setShowInsufficientCoinsAlert(true);
                } else {
                    setError('There was an error creating the reading:' + error.message);
                }
            } else {
                setError('An unexpected error occurred while creating the reading:');
                router.push('/error');
            }
        }
    };

    return (
        <div className={styles.container}>
            {!newReading && (
                <>
                    {user && (
                        <>
                            <h2 className={styles.title}>Choose a spread from the Tarot Reading Marketplace</h2>
                            <p className={styles.subtitle}>
                                {deviceType === 'mobile' && !showFullText ? (
                                    <>
                                        Select a layout and let the natural flow of insights shape your reading like the landscape is shaped by the elements. 
                                        Each layout brings a different perspective, like viewing the world through the changing seasons.
                                        <span className={styles.readMoreToggle} onClick={() => setShowFullText(true)}> Read more</span>
                                    </>
                                ) : (
                                    <>
                                Select a layout and let the natural flow of insights shape your reading like the landscape is shaped by the elements.
                                Each layout brings a different perspective, like viewing the world through the lens of the changing seasons. Consider 
                                your current situation as you would the weather, and choose a layout that suits your needs as a coat suits the climate. 
                                For a forecast to prepare for what&apos;s ahead or for understanding the current storm, the right layout is here to guide you.
                                    </>
                                )}
                            </p>
                        </>
                    )}
                    <p className={styles.tourLinkText}>Before you get started, <Link className={styles.tourLink} href="/readingtour">click here to take a tour of the reading interface.</Link></p>                    
                    {user && (
                        <div className={styles.buttonContainer}>
                            <CustomButton
                                onClick={() => router.push('/reading')}
                                buttonText="View Reading History"
                                type="action"
                            />
                        </div>
                    )}
                    <LayoutSelectorComponent onStartReading={handleStartReading} />
                    {error && <div className={styles.error}>{error}</div>}

                    <InsufficientCoinsAlert
                        isOpen={showInsufficientCoinsAlert}
                        closeAlert={() => setShowInsufficientCoinsAlert(false)}
                        onPurchaseCoins={() => router.push('/getcoins')}
                    />
                </>
            )}
            <CustomButton type='close' onClick={() => router.push('/')}>
                Close
            </CustomButton>
        </div>
    );
};

export default FormComponent;
