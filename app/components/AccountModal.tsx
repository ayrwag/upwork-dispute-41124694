// app/components/AccountModal.tsx
'use client';
import { Dialog } from '@radix-ui/themes';
import styles from './styles/AccountModal.module.css';
import Logo from '../../public/layouts/logo-login.svg';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import LoginForm from './LoginForm';
import ForgotPasswordForm from './ForgotPasswordForm';
import SignupForm from './SignupForm';
import GoToSignupTextBox from './GoToSignupTextBox';
import axios, { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import GoToLoginTextBox from './GoToLoginTextBox';
import { useUserStore } from '../store/userStore';
interface AccountModalProps {
    startingFace: string;
}

interface ErrorDetail {
    msg: string;
    param: string;
}

const AccountModal: React.FC<AccountModalProps> = (
    { startingFace }
) => {
    const [face, setFace] = useState<string>(startingFace);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [verifyPassword, setVerifyPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [referralCode, setReferralCode] = useState('');
    const [birthdate, setBirthdate] = useState('');
    const [isOver18, setIsOver18] = useState(false);
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [error, setError] = useState<string | undefined>(undefined);
    const [isClient, setIsClient] = useState(false);
    const router = useRouter();
    const { login, fetchCoins } = useUserStore();

    const handleFirstNameChange = (value: string) => {
        // Remove any quotes or stylized quotes
        const sanitizedValue = value.replace(/['"“”‘’]/g, '');
        setFirstName(sanitizedValue);
    };

    useEffect(() => {
        setError(undefined);
    }, [email, password, verifyPassword, firstName, birthdate, acceptTerms]);

    useEffect(() => {
        setIsClient(true);
    }, []);

    // Clear form state when switching to signup face
    useEffect(() => {
        if (face === 'signup') {
            setPassword('');
            setVerifyPassword('');
            setFirstName('');
            setBirthdate('');
            setIsOver18(false);
            setReferralCode('');
            setAcceptTerms(false);
            setError(undefined);
        }
    }, [face]);

    const handleSignup = async () => {
        const defaultError = 'An error occurred. Please try again later.';
        if (password !== verifyPassword) {
            setError('Passwords do not match');
            return;
        }

        if (!acceptTerms) {
            setError('You must accept the terms and conditions');
            return;
        }

        if (birthdate && !isOver18) {
            setError('You must be 18 years old or over to sign up.');
            return;
        }

        if (!birthdate && !isOver18) {
            setError('Please enter your birthdate or confirm that you are 18 or over to sign up.');
            return;
        }

        const currentDate = new Date();
        const minDate = new Date();
        minDate.setFullYear(currentDate.getFullYear() - 150);
        const maxDate = new Date();
        maxDate.setFullYear(currentDate.getFullYear() - 18);

        if (birthdate) {
            const birthDateObj = new Date(birthdate);
            if (birthDateObj < minDate || birthDateObj > maxDate) {
                setError('Please enter a valid date and be 18 years old or over to sign up.');
                return;
            }
        }

        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/users`,
                {
                    email,
                    password,
                    firstname: firstName,
                    birthdate,
                    isover18: isOver18,
                    referralcode: referralCode
                }
            );
            try {
                const loginResponse = await axios.post(
                    `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/login`,
                    {
                        email,
                        password,
                    }
                );

                login(loginResponse.data);
                fetchCoins();
                
                // Clear form state after successful signup
                setVerifyPassword('');
                setFirstName('');
                setBirthdate('');
                setIsOver18(false);
                setReferralCode('');
                setAcceptTerms(false);
                setError(undefined);
                
                router.push('/validate');
            } catch (error) {
                console.error('Login failed:', error);
                setError('Unable to establish your session. An unexpected error occurred. Please contact support@atmostarot.com');
            }
        } catch (error: unknown) {
            if (error instanceof AxiosError) {
                const axiosError = error as AxiosError<{ errors: ErrorDetail[] }>;
                if (axiosError.response && Array.isArray(axiosError.response.data.errors)) {
                    const message = axiosError.response.data.errors.map((e: ErrorDetail) => `${e.msg}`).join(', ');
                    setError(message || defaultError);
                } else {
                    setError(axiosError.message || defaultError);
                }
            } else {
                setError('An unexpected error occurred.');
            }
        }
    };

    if (!isClient) {
        return null;
    }

    return (
        <div className={styles.modalWrapper}>
            <Dialog.Content className={`${styles.glassmorphism} ${face === 'signup' ? styles.wideglass : ''}`}>
                <Image src={Logo} alt="Atmos logo" className={styles.modalLogo} />
                <div className={styles.atmosnamearea}>
                    <Dialog.Title className="flex flex-col">
                        <div className={styles.title}>
                            Atmospheric {<br />} Arcana
                            <span className={styles.tm}>TM</span>
                        </div>
                    </Dialog.Title>
                </div>
                {face === 'login' && (
                    <>
                        <LoginForm setFace={setFace} />
                        <GoToSignupTextBox setFace={setFace} />
                    </>
                )}
                {face === 'signup' && (
                    <>
                        <SignupForm
                            email={email}
                            setEmail={setEmail}
                            password={password}
                            setPassword={setPassword}
                            verifyPassword={verifyPassword}
                            setVerifyPassword={setVerifyPassword}
                            firstName={firstName}
                            setFirstName={handleFirstNameChange}
                            birthdate={birthdate}
                            setBirthdate={setBirthdate}
                            isOver18={isOver18}
                            setIsOver18={setIsOver18}
                            referralCode={referralCode}
                            setReferralCode={setReferralCode}
                            acceptTerms={acceptTerms}
                            setAcceptTerms={setAcceptTerms}
                            onSignup={handleSignup}
                            error={error}
                            setFace={setFace}
                        />
                        <GoToLoginTextBox setFace={setFace} />
                    </>
                )}
                {face === 'forgotpassword' && (
                    <>
                        <ForgotPasswordForm setFace={setFace} />
                        <GoToSignupTextBox setFace={setFace} />
                    </>
                )}
                {face === 'sessionexpired' && (
                    <>
                        <p>Your session has expired. Please log in again to continue.</p>
                        <LoginForm setFace={setFace} />
                        <GoToSignupTextBox setFace={setFace} />
                    </>
                )}
            </Dialog.Content>
        </div>
    )
};

export default AccountModal;
