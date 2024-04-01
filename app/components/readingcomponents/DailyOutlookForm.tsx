// app/components/DailyOutlookForm.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Reading } from '../../types';
import { Layout } from '../../types';
import { useRouter } from 'next/navigation';
import CostBadgeComponent from './CostBadgeComponent';
import { useUserStore } from '../../store/userStore';
import { useAuthConfig } from '../../hooks/useAuthConfig';

interface FormComponentProps {
    onFormSubmit: (data: Reading) => void;
    layout: Layout | null;
};

const FormComponent: React.FC<FormComponentProps> = (props) => {
    const [formState, setFormState] = useState({
        credits: 0
    });
    const [newReading, setNewReading] = useState<Reading | null>(null);
    const router = useRouter();
    const user = useUserStore((state) => state.user);
    const authConfig = useAuthConfig();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!authConfig) {
            console.error('Auth config is not available');
            return;
        }
        
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings`,
                {
                    userId: user?.userId,
                    deckId: 2,
                    credits: formState.credits,
                    layoutId: 4
                },
                authConfig
            );
            const newReading: Reading = {
                ...response.data.reading,
            };
            console.log(newReading);
            setNewReading(newReading);
            props.onFormSubmit(newReading); // Pass the data back to the parent component
        } catch (error) {
            console.error('Error creating reading:', error);
        }
    };

    const handleCancel = () => {
        router.push('/');
    };

    const stageCosts = props.layout?.Stages[0].StageCosts;
    const userCredits = user?.credits || 0;
    const isMember = user?.roleName === 'Member';
    const creditCost = stageCosts?.find((cost) => cost.ismember === isMember && cost.costtype === 'Advance')?.cost || 0;

    return (
        <>
            <section id="home" className="bg-white shadow overflow-hidden sm:rounded-lg p-4 md:p-6 lg:p-8 my-2">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">Welcome to the Daily Outlook</h2>
                <p className="mt-2 text-base md:text-lg text-gray-600">
                Embark on a journey of insight with your daily guide to wisdom and encouragement. 
                Every day holds a unique potential for growth, understanding, and inspiration. 
                Here, amidst the ever-changing skies of life, we offer you a beacon of light — 
                a momentary pause to reflect, recharge, and realign with your inner compass. 
                Let the Daily Outlook be your personal guide through the mysteries and marvels 
                that each new day brings.
                </p>
                <div className="mt-4">
                {isMember ? (
                    <p className="text-gray-600">
                    As a valued member, you receive <strong className="font-semibold">1 free card and its interpretation daily</strong>. 
                    Feeling curious for more insight? Expand your daily reading to <strong className="font-semibold">3 cards at no extra cost</strong>. 
                    For those seeking comprehensive guidance, you have the option to use credits to explore a full spread of up to <strong className="font-semibold">7 cards</strong>.
                    </p>
                ) : (
                    <p className="text-gray-600">
                    Welcome to your daily dose of insight. Each day, you are invited to receive <strong className="font-semibold">1 free card and its interpretation</strong>. 
                    Intrigued by what you find? Use credits to expand your reading up to <strong className="font-semibold">7 cards</strong>, choosing to stop and 
                    receive your interpretation after 3, 5, or the full 7 cards.
                    </p>
                )}
                </div>
            </section>
            <div>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>You have {userCredits} credits</label>&nbsp;
                        <button type="submit" className="btn btn-primary" disabled={(userCredits < creditCost)}>
                            Let&apos;s go!
                        </button>
                        <CostBadgeComponent cost={0} credits={0} />
                    </div>
                </form>
                <div className="flex justify-end">
                    <button type='submit' className='btn btn-secondary' onClick={ handleCancel } >
                        Cancel
                    </button>
                    { userCredits < creditCost && 
                        <>
                            <span className="text-danger">You don&apos;t have enough credits to proceed</span>
                            <span className="badge badge-info ml-2">Get more credits</span>
                        </>
                    }
                </div>
            </div>
        </>
    );
};

export default FormComponent;
