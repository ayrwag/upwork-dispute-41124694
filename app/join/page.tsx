// app/join/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import PubLayout from '../components/PubLayout';
import styles from '../components/AALayout.module.css';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import Image from 'next/image';
import LogoComponent from '../components/statusbar/LogoComponent';

const SignUpForm = () => {
    return (
        <div className="max-w-4xl mx-auto mt-10 p-6 bg-white shadow-md rounded-lg border border-gray-300 flex">
            <div className="w-1/3">
                <Image src="/signup.png" alt="Sign Up" className="h-full object-cover rounded-l-lg" width="512" height="896"/>
            </div>
            <div className="w-2/3 pl-6">
                <h2 className="text-2xl font-bold mb-6 text-center">Create Your Account</h2>
                <p className="mb-6 text-gray-700 text-center">Sign up to access exclusive content and features!</p>
                <form>
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2" htmlFor="email">Email:</label>
                        <input
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            type="email"
                            id="email"
                            name="email"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2" htmlFor="password">Password:</label>
                        <input
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            type="password"
                            id="password"
                            name="password"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2" htmlFor="verify-password">Verify Password:</label>
                        <input
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            type="password"
                            id="verify-password"
                            name="verify-password"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2" htmlFor="firstname">First Name:</label>
                        <input
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            type="text"
                            id="firstname"
                            name="firstname"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2" htmlFor="birthdate">Birthdate (optional):</label>
                        <input
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            type="date"
                            id="birthdate"
                            name="birthdate"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="inline-flex items-center">
                            <input
                                className="form-checkbox text-blue-600 focus:ring-blue-500 focus:ring-2"
                                type="checkbox"
                                id="terms"
                                name="terms"
                                required
                            />
                            <span className="ml-2 text-gray-700">
                                I accept the <a href="/terms-and-conditions" className="text-blue-600 underline">Terms & Conditions</a>
                            </span>
                        </label>
                    </div>
                    <div>
                        <button
                            className="w-full py-2 px-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            type="submit"
                        >
                            Sign Up
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
  };

const SignUpPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [verifyPassword, setVerifyPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [referralCode, setReferralCode] = useState('');
    const [birthdate, setBirthdate] = useState('');
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [error, setError] = useState<string | undefined>(undefined);
    const [isClient, setIsClient] = useState(false);
    const router = useRouter();

    useEffect(() => {
        setIsClient(true);
    }, []);

    const handleSignUp = () => {
        if (password !== verifyPassword) {
            setError('Passwords do not match');
            return;
        }

        if (!acceptTerms) {
            setError('You must accept the terms and conditions');
            return;
        }

        // Call API to see if email address is already in use
        const response = axios.get(`/api/signup?email=${email}`);

        axios.post('/api/signup', {
            email,
            password,
            firstName,
            birthdate,
            referralCode,
        }).then((response) => {
            console.log('Sign up response:', response);
            router.push('/login');
        }).catch((error) => {
            console.error('Sign up error:', error);
            setError('An error occurred. Please try again later.');
        });
    };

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
                <div className={styles.content}>
                    <h1>Sign Up</h1>
                    <SignUpForm />
                </div>
            </div>
        </PubLayout>
    );
};

export default SignUpPage;
