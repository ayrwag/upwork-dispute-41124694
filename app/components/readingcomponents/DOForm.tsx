// app/components/readingcomponents/DailyOutlookForm.tsx
import React, { useState } from 'react';
import axios from 'axios';
import { Reading, Layout } from '../../types';
import { useRouter } from 'next/navigation';
import CostBadgeComponent from './CostBadgeComponent';
import { useUserStore } from '../../store/userStore';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';

interface FormComponentProps {
    onFormSubmit: (data: Reading) => void;
    layout: Layout | null;
    reading: Reading | null;
};

const DailyOutlookForm: React.FC<FormComponentProps> = ({ onFormSubmit, layout, reading }) => {
    const [formState, setFormState] = useState({ coins: 0 });
    const router = useRouter();
    const user = useUserStore((state) => state.user);
    const token = useAuthConfig();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!reading) {
            try {
                const headers = createAuthHeaders(token);
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings`,
                    {
                        userId: user?.userId,
                        deckId: 2,
                        coins: formState.coins,
                        layoutId: 4,
                    },
                    headers
                );
                const newReading: Reading = { ...response.data.reading };
                onFormSubmit(newReading);
            } catch (error) {
                console.error('Error creating reading:', error);
                router.push('/error');
            }
        } else {
            onFormSubmit(reading);
        }
    };

    const handleCancel = () => {
        router.push('/');
    };

    const userCoins = user?.coins || 0;
    const isMember = user?.roleName === 'Member';
    const creditCost = (isMember ? layout?.membercost : layout?.usercost) || 0;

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
        <>
            <section id="home" className="bg-white bg-opacity-35 shadow overflow-hidden sm:rounded-lg p-4 md:p-6 lg:p-8 my-2">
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
                            For those seeking comprehensive guidance, you have the option to use coins to explore a full spread of up to <strong className="font-semibold">7 cards</strong>.
                        </p>
                    ) : (
                        <p className="text-gray-600">
                            Welcome to your daily dose of insight. Each day, you are invited to receive <strong className="font-semibold">1 free card and its interpretation</strong>. 
                            Intrigued by what you find? Use coins to expand your reading up to <strong className="font-semibold">7 cards</strong>, choosing to stop and 
                            receive your interpretation after 3, 5, or the full 7 cards.
                        </p>
                    )}
                </div>
            </section>
            <div>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>You have {userCoins} coins</label>&nbsp;
                        <button type="submit" className="btn btn-primary" disabled={(userCoins < creditCost)}>
                            {getButtonText()}
                        </button>
                        <CostBadgeComponent cost={0} coins={0} />
                    </div>
                </form>
                <div className="flex justify-end">
                    <button type='submit' className='btn btn-secondary' onClick={() => router.push('/reading')}>
                        View Reading History
                    </button>&nbsp;
                    <button type='submit' className='btn btn-secondary' onClick={ handleCancel } >
                        Return to Home
                    </button>
                    { userCoins < creditCost && 
                        <>
                            <span className="text-danger">You don&apos;t have enough coins to proceed</span>
                            <span className="badge badge-info ml-2">Get more coins</span>
                        </>
                    }
                </div>
            </div>
        </>
    );
};

export default DailyOutlookForm;
