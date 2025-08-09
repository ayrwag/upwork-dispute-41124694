// app/validate/page.tsx
'use client';
import React, { useState } from 'react';
import styles from '../components/AALayout.module.css';
import AALayout from '../components/AALayout';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import { useUserStore } from '../store/userStore';
import Section from '../components/SectionComponent';
import CustomButton from '../components/CustomButton';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '../../lib/utils';
import axios, { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import withAuth from '../hooks/withAuth';
import { useDeviceType } from '../hooks/useDeviceType';
import Image from 'next/image';
import { useSessionManagement } from '../hooks/useSessionManagement';

interface BackendError {
    message?: string;
}

const ValidatePage: React.FC = () => {
    const [code, setCode] = useState('');
    const user = useUserStore((state) => state.user);
    const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
    useSessionManagement(checkTokenAndLogout);
    const [error, setError] = useState<string | undefined>(undefined);
    const router = useRouter();
    const token = useAuthConfig();
    const [successMessage, setSuccessMessage] = useState('');
    const deviceType = useDeviceType();

    const handleCodeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setCode(event.target.value);
        setError(undefined);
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
            setSuccessMessage('Validation successful. Redirecting...');
            setTimeout(() => {
                router.push('/');
            }, 1700);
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

    const renderForm = (deviceType: string) => (
        <form onSubmit={handleSubmit} className={styles.formContainer}>
            <div className={styles.inputGroup}>
                <input 
                    type="text" 
                    className={styles.input}
                    value={code} 
                    onChange={handleCodeChange}
                    placeholder="Enter code"
                />
                <CustomButton 
                    type="submit"
                    overrideStyles={deviceType === 'mobile' ? { width: '100%' } : undefined}
                >
                    Validate
                </CustomButton>
            </div>
            {error && (
                <div className={styles.errortext}>
                    <p>{error}</p>
                </div>
            )}
            {successMessage && (
                <div className={styles.successText}>
                    {successMessage}
                </div>
            )}
        </form>
    );

    const renderWelcomeText = () => (
        <>
            <p className={styles.prose}>
                We&apos;re delighted to have you embark on this mystical journey with us. 
                To ensure the security of your account, please enter the unique code sent to your email. 
                This step will unlock the door to the enchanting world of tarot, where wisdom and guidance await you.
            </p>
        </>
    );

    return (
        <AALayout>
            <BreadcrumbComponent location="Email Validation" />
            <div className={styles.contentContainer}>
                <div className={styles.content}>
                    <h1>Email Validation</h1>
                </div>
                <div className={styles.article}>
                    {deviceType === 'mobile' ? (
                        <div className={styles.content}>
                            <h3>Welcome to Atmospheric Arcana!</h3>
                            {renderWelcomeText()}
                            <h3>Enter the validation code sent to your email</h3>
                            {renderForm(deviceType)}
                            <Image 
                                src="/validate.png" 
                                alt="Welcome!" 
                                width={300} 
                                height={500} 
                                priority 
                            />
                            <p>&nbsp;</p>
                        </div>
                    ) : (
                        <>
                            <Section
                                title={'Welcome to Atmospheric Arcana!'}
                                roundedCorners='top'
                                backgroundColor='#f0f0f0'
                                backgroundOpacity={0.3}
                                spacingBelow='none'
                            >
                                {renderWelcomeText()}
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
                                {renderForm(deviceType)}
                            </Section>
                        </>
                    )}
                </div>
            </div>
        </AALayout>
    );
};

export default withAuth(ValidatePage);
