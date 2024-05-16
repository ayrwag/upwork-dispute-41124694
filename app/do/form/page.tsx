// app/do/form/page.tsx
'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import DailyOutlookForm from '../../components/readingcomponents/DOForm';
import { Layout, Reading } from '../../types';
import axios, { AxiosRequestConfig } from 'axios';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';

const getKeyForToday = () => {
    const encodedTimeZone = encodeURIComponent(Intl.DateTimeFormat().resolvedOptions().timeZone);
    return `tdo-${encodedTimeZone}`;
}

const DailyOutlookFormPage: React.FC = () => {
    const token = useAuthConfig();
    const layoutRef = useRef<Layout | null>(null);
    const [domLoaded, setDomLoaded] = useState(false);
    const [reading, setReading] = useState<Reading | null>(null);
    const router = useRouter();

    useEffect(() => {
        if (!token || token === 'invalid token') return;

        const fetchDailyOutlookLayout = async (headers: AxiosRequestConfig) => {
            const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts/${process.env.NEXT_PUBLIC_DAILY_OUTLOOK_LAYOUT_ID}`;
            try {
                const response = await axios.get(url, headers);
                layoutRef.current = response.data;
                setDomLoaded(true);
            } catch (error) {
                console.error('Error fetching layout data:', error);
            }
        };

        const headers = createAuthHeaders(token);
        fetchDailyOutlookLayout(headers);
    }, [token]);

    useEffect(() => {
        if (!token || token === 'invalid token') return;

        const fetchReadingForToday = async (headers: AxiosRequestConfig) => {
            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/readings/${getKeyForToday()}`, headers);
                if (response.data && !response.data.message) {
                    setReading(response.data);
                }
            } catch (error) {
                console.error('Error fetching reading data:', error);
            }
        };

        const headers = createAuthHeaders(token);
        fetchReadingForToday(headers);
    }, [token]);

    const handleDailyOutlookFormSubmit = (newReading: Reading) => {
        setReading(newReading);
        router.push('/do/reading');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col bg-fixed" style={{ backgroundImage: `url('/weatherbackground.png')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <div className="header bg-neutral text-white text-center p-6">
                <h1 className="text-3xl font-bold">Daily Outlook</h1>
            </div>
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {!domLoaded && <div>Loading...</div>}
                {domLoaded && 
                    <DailyOutlookForm 
                        onFormSubmit={handleDailyOutlookFormSubmit} 
                        layout={layoutRef.current} 
                        reading={reading}
                    />
                }
            </main>
        </div>
    );
};

export default DailyOutlookFormPage;
