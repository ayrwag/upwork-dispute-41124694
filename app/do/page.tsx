// app/do/page.tsx
'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import DailyOutlookForm from '../components/readingcomponents/DailyOutlookFormNew';
import DailyOutlookFormMobile from '../components/readingcomponents/DailyOutlookFormMobile';
import { Layout, Reading } from '../types';
import axios, { AxiosRequestConfig } from 'axios';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { useUserStore } from '../store/userStore';
import { createAuthHeaders } from '../../lib/utils';
import VisitorDailyOutlook, { VisitorReading } from '../components/readingcomponents/VisitorDailyOutlook';
import PubLayout from '../components/PubLayout';
import styles from '../components/AALayout.module.css'
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import TopStatusBar from '../components/TopStatusBar';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';
import { ValidateCtaToast } from '../components/ValidateCtaToast';
import { useDeviceType } from '../hooks/useDeviceType';

const getKeyForToday = (isLoggedIn: boolean) => {
    if (isLoggedIn) {
        const encodedTimeZone = encodeURIComponent(Intl.DateTimeFormat().resolvedOptions().timeZone);
        return `tdo-${encodedTimeZone}`;
    } else {
        return 'vis';
    }
}

const DOPage: React.FC = () => {
    const token = useAuthConfig();
    const layoutRef = useRef<Layout | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [reading, setReading] = useState<Reading | VisitorReading | null>(null);
    const router = useRouter();
    const isLoggedIn = !!(token && token !== 'invalid token');
    const user = useUserStore((state) => state.user);
    const deviceType = useDeviceType();

    useEffect(() => {
        if (!isLoggedIn) {
            setIsLoading(false);
            return;
        }

        const fetchDailyOutlookLayout = async (headers: AxiosRequestConfig) => {
            const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts/${process.env.NEXT_PUBLIC_DAILY_OUTLOOK_LAYOUT_ID}`;
            try {
                const response = await axios.get(url, headers);
                layoutRef.current = response.data;
                setIsLoading(false);
            } catch (error) {
                console.error('Error fetching layout data:', error);
                if (axios.isAxiosError(error) && error.status === 401) {
                    router.push('/sessionexpired');
                } else {
                    router.push('/error');
                }
            }
        };

        const headers = createAuthHeaders(token);
        fetchDailyOutlookLayout(headers);
    }, [isLoggedIn, token, router]);

    useEffect(() => {
        const fetchReadingForToday = async (headers?: AxiosRequestConfig) => {
            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/${getKeyForToday(isLoggedIn)}`, headers);
                if (response.data && !response.data.message) {
                    setReading(response.data);
                }
            } catch (error) {
                console.error('Error fetching reading data:', error);
                if (axios.isAxiosError(error) && error.status === 401) {
                    router.push('/sessionexpired');
                } else {
                    router.push('/error');
                }
            }
        };

        const headers = isLoggedIn ? createAuthHeaders(token) : undefined;
        fetchReadingForToday(headers);
    }, [isLoggedIn, token, router]);

    const handleDailyOutlookFormSubmit = (newReading: Reading) => {
        setReading(newReading);
        router.push(`/do/${deviceType === 'mobile' ? 'm/' : ''}reading`);
    };

    return (
        <PubLayout>
            <BreadcrumbComponent location="Daily Outlook" />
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
                    <h1>Daily Outlook</h1>
                </div>
                <main className={styles.newmain}>
                    {isLoading && <div>Loading...</div>}
                    {!isLoading && isLoggedIn && deviceType !== 'mobile' && (
                        <DailyOutlookForm
                            onFormSubmit={handleDailyOutlookFormSubmit}
                            layout={layoutRef.current}
                            reading={reading as Reading}
                        />
                    )}
                    {!isLoading && isLoggedIn && deviceType === 'mobile' && (
                        <DailyOutlookFormMobile
                            onFormSubmit={handleDailyOutlookFormSubmit}
                            layout={layoutRef.current}
                            reading={reading as Reading}
                        />
                    )}
                    {!isLoading && !isLoggedIn && (
                        <VisitorDailyOutlook
                            cardId={(reading as VisitorReading)?.cardId}
                            imageUrl={(reading as VisitorReading)?.imageUrl}
                            title={(reading as VisitorReading)?.title}
                            width={(reading as VisitorReading)?.width}
                            height={(reading as VisitorReading)?.height}
                            interpretation={(reading as VisitorReading)?.interpretation}
                        />
                    )}
                </main>
            </div>
            <div>
                <ValidateCtaToast showOnLoad={user?.isEmailVerified === false} />
            </div>
        </PubLayout>
    );
};

export default DOPage;
