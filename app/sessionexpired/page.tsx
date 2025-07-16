// app/sessionexpired/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Dialog } from '@radix-ui/themes';
import PubLayout from '../components/PubLayout';
import styles from '../components/AALayout.module.css';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import Image from 'next/image';
import LogoComponent from '../components/statusbar/LogoComponent';
import chariotCardImage from 'public/decks/riderwaite/chariot.jpg';
import { useUserStore } from '../store/userStore';
import AccountModal from '../components/AccountModal';
import CustomButton from '../components/CustomButton';
import LoginOrSignup from '../components/LoginOrSignup';

const SessionExpiredPage = () => {
    const router = useRouter();
    const [domLoaded, setDomLoaded] = useState(false);
    const logout = useUserStore((state) => state.logout);

    useEffect(() => {
        logout();
        setDomLoaded(true);
    }, [logout]);

    const SessionExpired = () => {
        return (
            <div className={`max-w-3xl mx-auto my-10 p-6 bg-base bg-opacity-35 shadow-md rounded-lg border border-emphasis flex ${styles['form-container']}`}>
                <div className={`w-1/2 ${styles['image-container']}`}>
                    <Image src={chariotCardImage} alt="Logged out" className="h-full object-cover rounded-l-lg" width={281} style={{ height: 'auto' }} priority />
                </div>
                <div className={`w-1/2 pl-6 text-black ${styles['form-content']}`}>
                    <p>It&apos;s time to get back in the driver&apos;s seat. The Chariot symbolizes overcoming obstacles through willpower and determination&mdash;now you can use your determination and willpower to keep your momentum going. Please log back in to continue.</p>
                    <Dialog.Root>
                        <Dialog.Trigger>
                            <Button
                                style={{ color: 'white', background: 'var(--focus-a7)', width: '9vw', cursor: 'pointer', borderRadius: '9.5vw', boxShadow: '0.125rem 0.125rem 0.3125rem rgba(0, 0, 0, 0.1)' }}
                                variant="ghost"
                                size="3"
                                className="text-base responsive-text-sm font-noto"
                            >
                                Login
                            </Button>
                        </Dialog.Trigger>
                        <AccountModal startingFace='sessionexpired' />
                    </Dialog.Root>
                    <CustomButton type='action' onClick={() => router.push('/')}>
                        Go Home
                    </CustomButton>
                </div>
            </div>
        );
    }

    if (!domLoaded) {
        return null;
    }

    return (
        <PubLayout>
            <div className={styles.statusbar}>
                <LogoComponent />
            </div>
            <div className={styles.loginSignup}>
                <LoginOrSignup />
            </div>
            <BreadcrumbComponent location="Session Expired" />
            <div className={styles.contentContainer}>
                <div className={styles.content}>
                    <h1>Your session has expired!</h1>
                    <SessionExpired />
                </div>
            </div>
        </PubLayout>
    );
};

export default SessionExpiredPage;
