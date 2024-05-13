// app/components/NewReadingForm.tsx
import React, { useState } from 'react';
import axios from 'axios';
import { Reading } from '../../types';
import LayoutSelectorComponent from './LayoutSelectorComponent';
import { useUserStore } from '../../store/userStore';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';
import { useRouter } from 'next/navigation';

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
    const [newReading, setNewReading] = useState<any>(null);
    const token = useAuthConfig();
    const router = useRouter();

    const handleLayoutSelect = (layoutId: number) => {
        setFormState({ ...formState, layoutId });
    };

    const handleCancel = () => {
        router.push('/');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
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
                ...response.data.reading,
            };
            console.log(newReading);
            setNewReading(newReading);
            props.onFormSubmit(newReading); // Pass the data back to the parent component
        } catch (error) {
            console.error('Error creating reading:', error);
            alert('Error creating reading' + error);
        }
    };

    return (
        <>
            <div className="mx-auto my-8 p-4 shadow-lg rounded-lg bg-white max-w-7x1">
                {!newReading && (
                    <div>
                        <h2 className="text-center text-3xl font-semibold mb-4">Choose Your Reading Layout</h2>
                        <p className="text-center text-lg mb-6">
                            Select a layout and let the natural flow of insights shape your reading like the landscape is shaped by the elements.<br /> 
                            Each layout brings a different perspective, like viewing the world through the lens of the changing seasons. Consider<br />
                            your current situation as you would the weather, and choose a layout that suits your needs as a coat suits the climate.<br />
                            For a forecast to prepare for what&apos;s ahead or for understanding the current storm, the right layout is here to guide you.
                        </p>
                        <form onSubmit={handleSubmit} className="flex flex-col items-center">
                            <LayoutSelectorComponent onLayoutSelect={handleLayoutSelect} />
                            <button type="submit" className="mt-4 btn btn-primary transition-colors duration-150 ease-in-out">Start Reading</button>
                        </form>
                    </div>
                )}
            </div>
            <div className="flex justify-end">
                <button type='submit' className='btn btn-secondary' onClick={() => router.push('/reading')}>
                    View Reading History
                </button>&nbsp;
                <button type='submit' className='btn btn-secondary' onClick={ handleCancel } >
                    Return to Home
                </button>
            </div>
        </>
    );
};

export default FormComponent;
