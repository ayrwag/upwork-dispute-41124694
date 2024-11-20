// app/horoscope/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { useUserStore } from '../store/userStore';
import { createAuthHeaders } from '../../lib/utils';
import VisitorHoroscope from '../components/horoscopecomponents/VisitorHoroscope';
import PubLayout from '../components/PubLayout';
import styles from './HoroscopePage.module.css';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import TopStatusBar from '../components/TopStatusBar';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';
import { ValidateCtaToast } from '../components/ValidateCtaToast';
import SaveBirthdate from '../components/SaveBirthdate';
import CustomButton from '../components/CustomButton';
import { useRouter } from 'next/navigation';
import EnhancedHoroscope from './EnhancedHoroscope';
import { useDeviceType } from '../hooks/useDeviceType';

interface HoroscopeData {
    sign: string;
    horoscope: string;
}

const HoroscopePage: React.FC = () => {
    const token = useAuthConfig();
    const [currentHoroscope, setCurrentHoroscope] = useState<HoroscopeData | null>(null);
    const [sunSign, setSunSign] = useState<string | null>(null);
    const [hasBirthdate, setHasBirthdate] = useState(false);
    const [isLoadingSunSign, setIsLoadingSunSign] = useState(true);
    const [isLoadingHoroscope, setIsLoadingHoroscope] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const user = useUserStore((state) => state.user);
    const router = useRouter();
    const deviceType = useDeviceType();

    useEffect(() => {
        if (!user) {
            setIsLoadingSunSign(false);
            setIsLoadingHoroscope(false);
            return;
        }
    
        const fetchSunSign = async () => {
            if (!token || token === 'invalid token') {
                setIsLoadingSunSign(false);
                setIsLoadingHoroscope(false);
                return;
            }
    
            const headers = createAuthHeaders(token);
            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/users/settings/`, headers);
                const userSunSign = response.data.user.sunsign;
                setHasBirthdate(response.data.user.hasbirthdate);
                setSunSign(userSunSign);
                
                // Fetch initial horoscope for user's sun sign
                if (userSunSign) {
                    const horoscopeResponse = await axios.get(
                        `${process.env.NEXT_PUBLIC_API_BASE_URL}/horoscopes/${userSunSign}`,
                        headers
                    );
                    if (horoscopeResponse.data && !horoscopeResponse.data.message) {
                        setCurrentHoroscope({
                            sign: userSunSign,
                            horoscope: horoscopeResponse.data.horoscope
                        });
                    }
                }
            } catch (error) {
                setError('There was an error fetching the horoscope for your sun sign. Please try again later.');
            } finally {
                setIsLoadingSunSign(false);
                setIsLoadingHoroscope(false);
            }
        };
        fetchSunSign();
    }, [token, user]);    

    const handleSignSelect = async (sign: string): Promise<void> => {
        setIsLoadingHoroscope(true);
        const headers = createAuthHeaders(token);
        try {
            const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/horoscopes/${sign}`, headers);
            if (response.data && !response.data.message) {
                setCurrentHoroscope({
                    sign: sign,
                    horoscope: response.data.horoscope
                });
            }
        } catch (error) {
            setError('Error fetching horoscope data');
        } finally {
            setIsLoadingHoroscope(false);
        }
    };

    const handleBirthdateSubmit = async (sunsign: string, hasbirthdate: boolean) => {
        setHasBirthdate(hasbirthdate);
        setSunSign(sunsign);
    };
    
    return (
        <PubLayout>
            <BreadcrumbComponent location="Horoscope" />
            {user ? (
                <TopStatusBar />
            ) : (
                <>
                    <div className={styles.statusbar}>
                        <LogoComponent />
                    </div>
                    <div className={styles.loginSignup}>
                        <LoginOrSignup />
                    </div>
                </>
            )}
            <div className={styles.contentContainer}>
                <div className={styles.content}>
                    <h1>Daily Horoscope</h1>
                </div>
                <main className={styles.newmain}>
                    {(isLoadingSunSign || isLoadingHoroscope) && <div>Loading...</div>}
                    {!isLoadingSunSign && !user && <VisitorHoroscope />}
                    {!isLoadingSunSign && user && !sunSign && (
                        <SaveBirthdate onBirthdateSaved={handleBirthdateSubmit} />
                    )}
                    {!isLoadingSunSign && !isLoadingHoroscope && user && sunSign && currentHoroscope && (
                        <EnhancedHoroscope
                            userSign={sunSign}
                            currentSign={currentHoroscope.sign}
                            horoscope={currentHoroscope.horoscope}
                            onSignSelect={handleSignSelect}
                            isMobile={deviceType === 'mobile'}
                        />
                    )}
                </main>
            </div>
            {error && (
                <div className={styles.error}>
                    <p>{error}</p>
                </div>
            )}
            <ValidateCtaToast showOnLoad={user?.isEmailVerified === false} />
            <CustomButton type='close' onClick={() => router.back()}>
                Close
            </CustomButton>
        </PubLayout>
    );
};

export default HoroscopePage;
