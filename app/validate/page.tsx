// app/validate/page.tsx
'use client';
import React, { useState } from 'react';
import styles from '../components/AALayout.module.css';
import PubLayout from '../components/PubLayout';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import { useUserStore } from '../store/userStore';
import TopStatusBar from '../components/TopStatusBar';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';
import Section from '../components/SectionComponent';
import CustomButton from '../components/CustomButton';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '../../lib/utils';
import axios, { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';

interface BackendError {
    message?: string;
}

const ValidatePage: React.FC = () => {
    const [code, setCode] = useState('');
    const user = useUserStore((state) => state.user);
    const [error, setError] = useState<string | undefined>(undefined);
    const router = useRouter();
    const token = useAuthConfig();

    const handleCodeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setCode(event.target.value);
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!user) return;
        const defaultError = 'An error occurred. Please try again later.';
        try {
            const headers = createAuthHeaders(token);
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/users/verifycode`, { code },
                headers
            );
            user.isEmailVerified = true;
            router.push('/');
        } catch (error: unknown) {
            if (error instanceof AxiosError) {
                const axiosError = error as AxiosError<BackendError>;
                const backendMessage = axiosError.response?.data?.message || axiosError.message || defaultError;
                setError(backendMessage);
            } else {
                setError(defaultError);
            }
        }
    };

    const isWaitlist = user?.roleId ? Number(user!.roleId) === 6 : 0;

    return (
        <PubLayout>
            <BreadcrumbComponent location="Email Validation" />
            {user ? (
                <TopStatusBar />
            ) : (
                <>
                    <div className={styles.statusbar}>
                        <LogoComponent />
                    </div>
                    <div 
                        className="flex fixed text-white items-center" 
                        style={{ right: 35, top: 24, zIndex: 20 }}
                        >
                        <LoginOrSignup />
                    </div>
                </>
            )}
            <div className={styles.contentContainer}>
                <div className={styles.content}>
                    <h1>Email Validation</h1>
                </div>
                <div className={styles.article}>
                    <Section
                        title={isWaitlist ? 'Welcome to the Atmospheric Arcana Waitlist!' : 'Welcome to Atmospheric Arcana!'}
                        roundedCorners='top'
                        backgroundColor='#f0f0f0'
                        backgroundOpacity={0.3}
                        spacingBelow='none'
                    >
                        {isWaitlist && (
                            <p className={styles.prose}>Thank you for signing up! You are <strong>on the waitlist</strong> to be one of the first users of 
                            Atmospheric Arcana Tarot!</p>
                        )}
                        <p className={styles.prose}>We&apos;re delighted to have you embark on this mystical journey with us. 
                            To ensure the security of your account, please enter the unique code sent to your email. 
                            This step will unlock the door to the enchanting world of tarot, where wisdom and guidance await you.</p>
                        {isWaitlist && (
                            <p className={styles.prose}>On the waitlist, you can still read your Daily Outlook, view the Collective Forecast Center, and read the 
                            Explore Tarot links. We encourage exploration! Once the waitlist period has concluded, you will have full access to the site. In the 
                            meantime, sit back, relax, enjoy the Daily Outlook and we will email you when we launch!</p>
                        )}
                    </Section>
                    <Section
                        title='Enter the validation code sent to your email'
                        imgSrc='/validate.png'
                        imgAlt='Welcome!'
                        backgroundColor='#f0f0f0'
                        backgroundOpacity={0.3}
                        spacingBelow='none'
                        roundedCorners='bottom'
                    >
                        <form onSubmit={handleSubmit}>
                            <span className="flex">
                                <label>
                                    <input type="text" className="mr-4" value={code} onChange={handleCodeChange} />
                                </label>
                                <CustomButton type="submit" onClick={()=>{}}>Validate</CustomButton>
                            </span>
                            {error && <p>{error}</p>}
                        </form>
                    </Section>
                </div>
            </div>
        </PubLayout>
    );
};

export default ValidatePage;
