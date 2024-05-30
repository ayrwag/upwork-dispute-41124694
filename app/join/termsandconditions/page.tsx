// app/join/termsandconditions/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PubLayout from '../../components/PubLayout';
import styles from '../../components/AALayout.module.css';
import { BreadcrumbComponent } from '../../components/BreadcrumbComponent';
import LogoComponent from '../../components/statusbar/LogoComponent';
import TermsAndConditions from '../../components/TermsAndConditions';

const TermsAndConditionsPage: React.FC = () => {
    const [isClient, setIsClient] = useState(false);
    const router = useRouter();

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return null; // Prevent rendering on the server
    }

    return (
        <PubLayout>
            <div className={styles.statusbar}>
                <LogoComponent />
            </div>
            <BreadcrumbComponent location="Join" />
            <div className={styles.contentContainer}>
                <div className={styles.summary}>
                    <TermsAndConditions />
                </div>
            </div>
        </PubLayout>
    );
};

export default TermsAndConditionsPage;
