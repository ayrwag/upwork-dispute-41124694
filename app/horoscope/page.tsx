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
import { useDeviceType } from '../hooks/useDeviceType';
import HoroscopeDisplay from './HoroscopeDisplay';

interface HoroscopeData {
    sign: string;
    horoscope: string;
}

const HoroscopePage: React.FC = () => {
    const token = useAuthConfig();
    const [horoscopeData, setHoroscopeData] = useState(null);
    const [sunSign, setSunSign] = useState<string | null>(null);
    const [hasBirthdate, setHasBirthdate] = useState(false);
    const [isLoadingSunSign, setIsLoadingSunSign] = useState(true);
    const [isLoadingHoroscope, setIsLoadingHoroscope] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [currentSign, setCurrentSign] = useState<string | null>(null);
    const [hasNatalChart, setHasNatalChart] = useState<boolean | null>(null);
    const user = useUserStore((state) => state.user);
    const router = useRouter();
    const deviceType = useDeviceType();

    useEffect(() => {
        let isMounted = true;
    
        const fetchUserData = async () => {
            if (!user) {
                setIsLoadingSunSign(false);
                setIsLoadingHoroscope(false);
                return;
            }
    
            if (!token || token === 'invalid token') {
                setIsLoadingSunSign(false);
                setIsLoadingHoroscope(false);
                return;
            }
    
            const headers = createAuthHeaders(token);
            try {
                // Fetch user settings
                const settingsResponse = await axios.get(
                    `${process.env.NEXT_PUBLIC_API_BASE_URL}/users/settings/`, 
                    headers
                );
                const userSunSign = settingsResponse.data.user.sunsign;
                if (isMounted) {
                    setHasBirthdate(settingsResponse.data.user.hasbirthdate);
                    setSunSign(userSunSign);
                    setCurrentSign(userSunSign);
                }

                // Fetch horoscope data
                const horoscopeResponse = await axios.get(
                    `${process.env.NEXT_PUBLIC_API_BASE_URL}/horoscopes/user/current`,
                    headers
                );
    
                if (isMounted) {
                    setHoroscopeData(horoscopeResponse.data);
                }
            } catch (error) {
                if (isMounted) {
                    setError('There was an error fetching your horoscope data. Please try again later.');
                }
            } finally {
                if (isMounted) {
                    setIsLoadingSunSign(false);
                    setIsLoadingHoroscope(false);
                }
            }
    
            if (!isMounted || !user) return;
    
            try {
                await axios.get(
                    `${process.env.NEXT_PUBLIC_API_BASE_URL}/natalCharts/`,
                    headers
                );
                if (isMounted) setHasNatalChart(true);
            } catch (err: any) {
                if (!isMounted) return;
    
                if (err?.response?.status === 404) {
                    setHasNatalChart(false);
                } else {
                    setError('There was an error checking your natal chart.');
                }
            }
        };

        fetchUserData();
        return () => {
            isMounted = false;
        };
    }, [token, user]);    

    const fetchHoroscopeData = async () => {
        if (!token || !user) {
            return;
        }
        
        setIsLoadingHoroscope(true);
        const headers = createAuthHeaders(token);
        try {
            const horoscopeResponse = await axios.get(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/horoscopes/user/current`,
                headers
            );
            setHoroscopeData(horoscopeResponse.data);
        } catch (error) {
            console.error('fetchHoroscopeData: Error', error);
            setError('There was an error fetching your horoscope data. Please try again later.');
        } finally {
            setIsLoadingHoroscope(false);
        }
    };

    const handleSignSelect = async (sign: string): Promise<void> => {
        setCurrentSign(sign);
    };

    const handleBirthdateSubmit = async (sunsign: string, hasbirthdate: boolean) => {
        setHasBirthdate(hasbirthdate);
        setSunSign(sunsign);
        setCurrentSign(sunsign);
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
                    <main className={styles.mainContent}>
                        {(isLoadingSunSign || isLoadingHoroscope) && (
                            <div>Loading...</div>
                        )}
                        
                        {!isLoadingSunSign && !user && (
                            <VisitorHoroscope />
                        )}
                        
                        {!isLoadingSunSign && user && !sunSign && (
                            <SaveBirthdate onBirthdateSaved={handleBirthdateSubmit} />
                        )}

                        {user && hasNatalChart === false && (
                            <div className={styles.natalChartPrompt}>
                                <p>You don&apos;t have a natal chart yet.<br/>Your chart helps tailor horoscopes to your unique cosmic blueprint.</p>
                                <CustomButton overrideStyles={{width:'200px'}} onClick={() => router.push('/natalchart/setup')}>
                                    Create My Natal Chart
                                </CustomButton>
                            </div>
                        )}
                        
                        {!isLoadingSunSign && 
                         !isLoadingHoroscope && 
                         user && 
                         sunSign && 
                         currentSign && 
                         horoscopeData && (
                            <HoroscopeDisplay
                                userSign={sunSign}
                                currentSign={currentSign}
                                horoscopeData={horoscopeData}
                                onSignSelect={handleSignSelect}
                                onHoroscopeRequest={fetchHoroscopeData}  // Add this prop
                                isMobile={deviceType === 'mobile'}
                                isLoggedIn={!!user}
                            />
                        )}
                    </main>
                </div>
            </div>
            {error && (
                <div className={styles.error}>
                    <p>{error}</p>
                </div>
            )}
            
            {user && (
                <ValidateCtaToast showOnLoad={user?.isEmailVerified === false} />
            )}
            
            <CustomButton type='close' onClick={() => router.back()}>
                Close
            </CustomButton>
        </PubLayout>
    );
}

export default HoroscopePage;
