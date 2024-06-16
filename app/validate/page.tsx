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

const ValidatePage: React.FC = () => {
    const [code, setCode] = useState('');
    const user = useUserStore((state) => state.user);

    const handleCodeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setCode(event.target.value);
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        // TODO: Add code validation logic here
    };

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
                        title='Welcome to Atmospheric Arcana!'
                        imgSrc='/validate.png'
                        imgAlt='Welcome!'
                        roundedCorners='top'
                        backgroundColor='#f0f0f0'
                        backgroundOpacity={0.3}
                        spacingBelow='none'
                    >
                        We&apos;re delighted to have you embark on this mystical journey with us. 
                            To ensure the security of your account, please enter the unique code sent to your email. 
                            This step will unlock the door to the enchanting world of tarot, where wisdom and guidance await you.
                    </Section>
                    <Section
                        title='Enter the code sent to your email'
                        backgroundColor='#f0f0f0'
                        backgroundOpacity={0.3}
                        roundedCorners='bottom'
                    >
                        <form onSubmit={handleSubmit}>
                            <label>
                                <input type="text" value={code} onChange={handleCodeChange} />
                            </label>
                            <CustomButton type="submit" onClick={()=>{}}>Validate</CustomButton>
                        </form>
                    </Section>
                </div>
            </div>
        </PubLayout>
    );
};

export default ValidatePage;
