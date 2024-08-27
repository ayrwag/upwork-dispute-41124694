// app/do/reading/page.tsx
'use client';
import React, { useState, useEffect, useRef } from 'react';
import withAuth from '../../hooks/withAuth';
import ReadingCanvas from '../../components/readingcomponents/ReadingCanvas';
import { Reading, Layout } from '../../types';
import axios, { AxiosRequestConfig } from 'axios';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { useRouter } from 'next/navigation';
import { createAuthHeaders } from '../../../lib/utils';
import AALayout from '../../components/AALayout';
import styles from '../../components/AALayout.module.css';
import { useUserStore } from '../../store/userStore';
import { useSessionManagement } from '../../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../../components/BreadcrumbComponent';

const getKeyForToday = () => {
    const encodedTimeZone = encodeURIComponent(Intl.DateTimeFormat().resolvedOptions().timeZone);
    return `tdo-${encodedTimeZone}`;
}

const DailyOutlookReading: React.FC = () => {
    const token = useAuthConfig();
    const { fetchCoins } = useUserStore();
    const [reading, setReading] = useState<Reading | null>(null);
    const layoutRef = useRef<Layout | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [interpretationId, setInterpretationId] = useState<number>(0);
    const [ding, setDing] = useState<boolean>(false);
    const [error, setError] = useState<string | undefined>(undefined);
    const router = useRouter();
    const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);

    useSessionManagement(checkTokenAndLogout);

    useEffect(() => {
        if (!token || token === 'invalid token') return;

        const fetchDailyOutlookLayout = async (headers: AxiosRequestConfig) => {
            const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts/${process.env.NEXT_PUBLIC_DAILY_OUTLOOK_LAYOUT_ID}`;
            try {
                const response = await axios.get(url, headers);
                layoutRef.current = response.data;
            } catch (error) {
                console.error('Error fetching layout data:', error);
                router.push('/error');
            }
        };

        const headers = createAuthHeaders(token);
        fetchDailyOutlookLayout(headers);
        setDing(true);
    }, [token, router]);

    useEffect(() => {
        if (!ding || !token) return;

        const fetchReadingForToday = async (headers: AxiosRequestConfig) => {
            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/${getKeyForToday()}`, headers);
                if (response.data && !response.data.message) {
                    setReading(response.data);
                }
            } catch (error) {
                console.error('Error fetching reading data:', error);
                router.push('/error');
            } finally {
                setIsLoading(false);
            }
        };

        const headers = createAuthHeaders(token);
        fetchReadingForToday(headers);
        setDing(false);
    }, [token, ding, router]);

    useEffect(() => {
        if (!reading || !reading.readingstages) {
            setInterpretationId(0);
            return;
        }

        const lastStageIndex = reading.readingstages.length - 1;
        const interpretationId = reading.readingstages[lastStageIndex].interpretation?.interpretationid;

        if (interpretationId) {
            if (reading.readingstages[lastStageIndex].interpretation?.status !== 'Complete') {
                setInterpretationId(parseInt(interpretationId));
            } else {
                setInterpretationId(0);
            }
        } else {
            setInterpretationId(0);
        }
    }, [reading]);

    useEffect(() => {
        if (interpretationId <= 0) return;
        let retryCount = 0;
        const maxRetries = 60;

        const pollData = async () => {
            if (retryCount >= maxRetries) {
                console.warn('Max retries reached. Stopping polling.');
                setError('I was unable to retrieve the interpretation. Please give me a minute and try again.');
                console.warn('Max retries exceeded for interpretation:', interpretationId);
                clearInterval(intervalId);
                return;
            }
            retryCount += 1;

            try {
                const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/interpretations/${interpretationId}`;
                const headers = createAuthHeaders(token);
                const response = await axios.get(url, headers);
                if (response.data.interpretation && response.data.status === 'Complete') {
                    clearInterval(intervalId);
                    setInterpretationId(0);
                    setDing(true);
                }
            } catch (error) {
                console.error('Error fetching record:', error);
                router.push('/error');
            }
        };

        const intervalId = setInterval(pollData, 2300);
        return () => clearInterval(intervalId);
    }, [token, interpretationId, router]);

    const handleRequestInterpretation = async () => {
        checkTokenAndLogout();
        if (!token || !reading || !reading.readingstages) return;
        const lastStageIndex = reading.readingstages.length - 1;
        setInterpretationId(-1);
        try {
            const headers = createAuthHeaders(token);
            const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/interpretations`;
            const response = await axios.post(url, { 
                readingId: reading.readingid, 
                stageId: reading.readingstages[lastStageIndex].readingstageid 
            }, headers);
            setDing(true);
        } catch (error) {
            console.error('Error requesting interpretation:', error);
            router.push('/error');
        }
    };

    const handleNavigation = async (stageId: number) => {
        checkTokenAndLogout();
        if (!token || !reading) return;
        try {
            const endpoint = stageId > reading.readingstages.length ? 'skip' : 'stages';
            const headers = createAuthHeaders(token);
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/${reading.readingid}/${endpoint}`, {}, headers
            );
            setReading(response.data);
            fetchCoins();
        } catch (error) {
            console.error('Error navigating stages:', error);
            router.push('/error');
        }
    };

    return (
        <AALayout>
        <BreadcrumbComponent location="Daily Outlook" />
        <div className={styles.contentContainer}>
            <div className={styles.content}>
                <h1>Daily Outlook</h1>
                <div className={styles.infoBox}>
                    <div className={styles.infoBoxText}>
                        <p>The Daily Outlook provides daily guidance through tarot cards. Your reading starts with a single card and its interpretation for today. You 
                            can deepen your insights by adding more cards, up to a total of 7. (Some actions require Cloud Coins.) At any point, you may request an 
                            expanded interpretation for a more detailed understanding. Requesting an interpretation will conclude the reading for today.</p>
                    </div>
                </div>
            </div>
            <main className={styles.mainContainer}>
                {isLoading &&
                    <div>Loading...</div>
                }
                {reading && !isLoading &&
                    <ReadingCanvas
                        reading={reading}
                        layout={layoutRef.current}
                        onRequestInterpretation={handleRequestInterpretation}
                        onNavigate={handleNavigation}
                        onCloseReading={() => router.push('/do')}
                        error={error}
                    />
                }
            </main>
        </div>
        </AALayout>
    );
};

export default withAuth(DailyOutlookReading);
