// app/components/NewReadingForm.tsx
import React, { useState } from 'react';
import axios from 'axios';
import { Reading } from '../../types';
import LayoutSelectorComponent from './LayoutSelectorComponent';
import { useUserStore } from '../../store/userStore';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';
import { useRouter } from 'next/navigation';
import InsufficientCoinsAlert from '../purchasecomponents/InsufficientCoinsAlert';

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
    const [showInsufficientCoinsAlert, setShowInsufficientCoinsAlert] = useState(false); // State for the alert visibility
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
        <>
            <div className="mx-auto my-8 p-4 shadow-lg rounded-lg bg-white bg-opacity-35 max-w-7x1">
                {!newReading && (
                    <div>
                        <h2 className="text-center text-3xl font-semibold mb-4">Choose the Spread for your New Reading</h2>
                        <p className="text-center text-lg mb-6">
                            Select a layout and let the natural flow of insights shape your reading like the landscape is shaped by the elements.<br /> 
                            Each layout brings a different perspective, like viewing the world through the lens of the changing seasons. Consider<br />
                            your current situation as you would the weather, and choose a layout that suits your needs as a coat suits the climate.<br />
                            For a forecast to prepare for what&apos;s ahead or for understanding the current storm, the right layout is here to guide you.
                        </p>
                        <form onSubmit={handleSubmit} className="flex flex-col items-center">
                            <LayoutSelectorComponent onLayoutSelect={handleLayoutSelect} />
                            {error && <div className="text-red-500 mt-2">{error}</div>}
                            <button type="submit" className="mt-4 btn btn-primary transition-colors duration-150 ease-in-out">Start Reading</button>
                        </form>
                        <InsufficientCoinsAlert
                            isOpen={showInsufficientCoinsAlert}
                            closeAlert={() => setShowInsufficientCoinsAlert(false)}
                            onPurchaseCoins={() => router.push('/getcoins')}
                        />
                    </div>
                )}
            </div>
            <div className="flex justify-end">
                <button type='submit' className='btn btn-secondary' onClick={() => router.push('/reading')}>
                    View Reading History
                </button>
                <button type='submit' className='btn btn-secondary ml-2' onClick={ handleCancel }>
                    Return to Home
                </button>
            </div>
        </>
    );
};

export default FormComponent;
