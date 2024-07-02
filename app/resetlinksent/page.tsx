'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import styles from '../components/AALayout.module.css';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import { useUserStore } from '../store/userStore';
import PubLayout from '../components/PubLayout';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';
import Section from '../components/SectionComponent';
import CustomButton from '../components/CustomButton';

const ResetLinkSent: React.FC = () => {
    const router = useRouter();
    const user = useUserStore((state) => state.user);

    if (user) {
        router.push('/');
    }

    return (
        <PubLayout>
            <BreadcrumbComponent location="Reset Link Sent" />
            <div className={styles.statusbar}>
                <LogoComponent />
            </div>
            <div 
                className="flex fixed text-white items-center" 
                style={{ right: 35, top: 24, zIndex: 20 }}
                >
                <LoginOrSignup />
            </div>
            <div className={styles.contentContainer}>
                <div className={styles.content}>
                    <h1>Password Reset Link Sent</h1>
                </div>
                <div className={styles.article}>
                    <Section
                        title='What&apos;s Next?'
                        imgSrc='/explore/aalogowithclouds.png'
                        imgAlt='logo'
                        backgroundColor="#f0f0f0"
                        backgroundOpacity={0.3}
                        spacingBelow="none"
                        roundedCorners="both"
                    >
                        <p>
                            We&apos;ve sent you an email with instructions to reset your password.
                            Please check your inbox for an email with the subject line:
                        </p>
                        <h3>&quot;Atmospheric Arcana - Password Reset Instructions&quot;</h3>
                        <p>
                            If you do not see the email in your inbox, please check your spam or junk folder.
                            The email contains a link that will take you to a page where you can reset your password.
                        </p>
                    </Section>
                    <Section
                        title="Need Help?"
                        imgSrc="/landing/support.png"
                        imgAlt="Need Help"
                        backgroundColor="#f0f0f0"
                        backgroundOpacity={0.2}
                        spacingBelow="wide"
                        roundedCorners="both"
                    >
                        <p>
                            If you continue to experience issues, please reach out to our support team at support@atmostarot.com.
                        </p>
                    </Section>
                </div>
            </div>
            <CustomButton type='close' onClick={() => router.push('/')}>Close</CustomButton>
        </PubLayout>
    );
}

export default ResetLinkSent;
