// app/components/HoroscopeForm.tsx
import React from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useUserStore } from '../../store/userStore';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';
import CustomButton from '../CustomButton';
import styles from './HoroscopeForm.module.css';

interface HoroscopeFormProps {
    onFormSubmit: (data: any) => void;
    layout: any | null;
    horoscope: any | null;
}

const HoroscopeForm: React.FC<HoroscopeFormProps> = ({ onFormSubmit, layout, horoscope }) => {
    const router = useRouter();
    const { user } = useUserStore(state => ({ user: state.user }));
    const token = useAuthConfig();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!horoscope) {
            const isHoroscopeSubmitting = localStorage.getItem('isHoroscopeSubmitting');
            if (isHoroscopeSubmitting) return;
            localStorage.setItem('isHoroscopeSubmitting', 'true');
            try {
                const headers = createAuthHeaders(token);
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_API_BASE_URL}/horoscopes`,
                    { sunSign: layout?.sunSign }, // sunSign should be provided via props or layout
                    headers
                );
                onFormSubmit(response.data);
            } catch (error) {
                console.error('Error creating horoscope:', error);
                router.push('/error');
            } finally {
                localStorage.removeItem('isHoroscopeSubmitting');
            }
        } else {
            onFormSubmit(horoscope);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.rightBox}>
                <h1>Welcome to Your Daily Horoscope!</h1>
                <p>Your cosmic guide for the day, personalized to your sun sign. Reflect, recharge, and realign with the celestial energies guiding you.</p>
                <form onSubmit={handleSubmit}>
                    <CustomButton
                        buttonText="Get Your Horoscope"
                        type="submit"
                    />
                </form>
            </div>
        </div>
    );
};

export default HoroscopeForm;
