// app/components/readingcomponents/NewReadingForm.tsx
'use client';
import React, { useState } from 'react';
import axios from 'axios';
import { Reading } from '../../types';
import LayoutSelectorComponent from './LayoutSelectorComponent';
import { useUserStore } from '../../store/userStore';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';
import { useRouter } from 'next/navigation';
import InsufficientCoinsAlert from '../purchasecomponents/InsufficientCoinsAlert';
import CustomButton from '../CustomButton';
import styles from './NewReadingForm.module.css';

interface FormComponentProps {
    onFormSubmit: (data: Reading) => void;
};

const FormComponent: React.FC<FormComponentProps> = (props) => {
    const user = useUserStore((state) => state.user);
    const [formState, setFormState] = useState({
        readingtype: 'Daily', 
        question: 'Work', 
        coins: 0,
        layoutId: 0
    });
    const [newReading, setNewReading] = useState<Reading | null>(null);
    const [showInsufficientCoinsAlert, setShowInsufficientCoinsAlert] = useState(false);
    const [error, setError] = useState('');
    const token = useAuthConfig();
    const router = useRouter();

    const handleLayoutSelect = (layoutId: number) => {
        setFormState({ ...formState, layoutId });
        setError('');
    };

    const handleCancel = () => {
        router.push('/');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (formState.layoutId === 0) {
            setError('Please select a spread type.');
            return;
        }
        try {
            const headers = createAuthHeaders(token);
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings`,
                {
                    userId: user?.userId,
                    deckId: 2,
                    layoutId: formState.layoutId,
                    readingtype: formState.readingtype,
                    coins: formState.coins,
                },
                headers
            );
            const newReading: Reading = {
                ...response.data.reading
            };
            console.log(newReading);
            setNewReading(newReading);
            props.onFormSubmit(newReading);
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
                    <h2 className={styles.title}>Choose a spread from the Tarot Reading Marketplace</h2>
                    <p className={styles.subtitle}>
                        Select a layout and let the natural flow of insights shape your reading like the landscape is shaped by the elements.<br /> 
                        Each layout brings a different perspective, like viewing the world through the lens of the changing seasons. Consider<br />
                        your current situation as you would the weather, and choose a layout that suits your needs as a coat suits the climate.<br />
                        For a forecast to prepare for what&apos;s ahead or for understanding the current storm, the right layout is here to guide you.
                    </p>
                    <form onSubmit={handleSubmit} className={styles.form}>
                        <LayoutSelectorComponent onLayoutSelect={handleLayoutSelect} />
                        {error && <div className={styles.error}>{error}</div>}
                        <button type="submit" className={styles.actionButton}>Start Reading</button>
                    </form>
                    <InsufficientCoinsAlert
                        isOpen={showInsufficientCoinsAlert}
                        closeAlert={() => setShowInsufficientCoinsAlert(false)}
                        onPurchaseCoins={() => router.push('/getcoins')}
                    />
                </>
            )}
            <div className={styles.buttonContainer}>
                <CustomButton
                    onClick={() => router.push('/reading')}
                    buttonText="View Reading History"
                    type="button"
                />
                <CustomButton
                    onClick={handleCancel}
                    buttonText="Return to Home"
                    type="button"
                    overrideStyles={{ marginLeft: '0.5rem' }}
                />
            </div>
        </div>
    );
};

export default FormComponent;
