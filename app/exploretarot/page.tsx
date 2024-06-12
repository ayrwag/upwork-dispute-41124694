'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import styles from '../components/AALayout.module.css';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import { useUserStore } from '../store/userStore';
import TopStatusBar from '../components/TopStatusBar';
import PubLayout from '../components/PubLayout';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';
import Section from '../components/SectionComponent';
import CustomButton from '../components/CustomButton';

const ExploreTarotPage: React.FC = () => {
    const router = useRouter();
    const user = useUserStore((state) => state.user);

    return (
        <PubLayout>
            <BreadcrumbComponent location="Explore Tarot" />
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
                    <h1>Explore Tarot</h1>
                </div>
                <div className={styles.article}>
                    <Section title="Welcome to Explore Tarot" imgSrc="/explore/intro.png" imgAlt="Welcome to Explore Tarot" imgPosition="center" backgroundImage='/explore/banner.png' backgroundColor="#f0f0f0" spacingBelow="none" roundedCorners="both">
                        Welcome to Explore Tarot at Atmospheric Arcana, where the timeless tradition of Tarot meets innovative interpretation through our custom,
                        rebalanced deck. This section of our site is dedicated to introducing you to the world of Tarot, providing a foundational understanding of its
                        history, symbolism, and uses, while also highlighting how Atmospheric Arcana reinterprets this mystical tool with a unique twist that integrates
                        weather phenomena into the fabric of each reading.
                    </Section>
                    <Section title="History of Tarot" imgSrc="/explore/history.png" imgAlt="History of Tarot" imgPosition="center" backgroundColor="#fff" spacingBelow="none" roundedCorners="top">
                        Tarot has been used for centuries by spiritualists seeking guidance through life&apos;s journey. Created as a card playing game by Duke Filippo Maria Visconti of Milan who, in 1425, commissioned an allegorical card game
                        based on virtues and temptations, Tarot has become something entirely different leaving an imprint on cultures around the globe (and the common bicycle deck!).
                    </Section>
                    <Section title="Our Unique Approach" imgSrc="/explore/approach.png" imgAlt="Our Unique Approach" imgPosition="center" backgroundColor="#f0f0f0" spacingBelow="none" roundedCorners="none">
                        At Atmospheric Arcana we honor the tradition of Tarot-driven guidance with our own twist- bringing Tarot to the earth and sky. Weather often behaves and looks like how we feel. Drawing comparisons with weather and using 
                        A.I., Atmospheric Arcana aims to provide a comprehensive platform that not only educates but also inspires visitors to integrate the wisdom of Tarot into their daily life, with the added dimension of atmospheric insights.
                    </Section>
                    <Section title="Daily Outlook" imgSrc="/explore/daily.png" imgAlt="Daily Outlook" imgPosition="right" backgroundColor="#fff" spacingBelow="none" roundedCorners="bottom">
                        Daily Outlook is the place to go for daily guidance and enrichment to your self-care practice for new personal insights. Memberships receive a daily free 3-card forecast.
                    </Section>
                    <Section title="Tarot Marketplace" imgSrc="/explore/marketplace.png" imgAlt="Tarot Marketplace" imgPosition="left" backgroundColor="#f0f0f0" spacingBelow="none" roundedCorners="both">
                        Tarot Marketplace allows you to choose among traditional and dynamic Tarot spreads for more in-depth readings with specificity on relationships, the future, the past, and the present.
                    </Section>
                    <Section title="Collective Forecast" imgSrc="/explore/collective.png" imgAlt="Collective Forecast" imgPosition="right" backgroundColor="#fff" spacingBelow="none" roundedCorners="top">
                        Collective Forecast reveals the daily “collective” card to foster deeper connections within ourselves, our communities, and all of Atmospheric Arcana&apos;s users around the world.
                    </Section>
                    <Section title="My Tarot Journey" imgSrc="/explore/journey.png" imgAlt="My Tarot Journey" imgPosition="left" backgroundColor="#f0f0f0" spacingBelow="none" roundedCorners="none">
                        My Tarot Journey archives your readings for enhanced intro and retrospection. Cloud Coins are available for purchase on this page.
                    </Section>
                    <Section title="Fun! And Quizzes!" imgSrc="/explore/fun.png" imgAlt="Fun! And Quizzes!" imgPosition="right" backgroundColor="#fff" spacingBelow="none" roundedCorners="both">
                        Fun! And Quizzes! Is under construction and we can&apos;t wait to reveal the fun Tarot adjacent activities and resources available to our users and members.
                    </Section>
                    <Section title="About Us" imgSrc="/explore/about.png" imgAlt="About us" imgPosition="center" backgroundColor="#f0f0f0" spacingBelow="none" roundedCorners="top">
                        At the intersection of technology and intuition, you find us!
                    </Section>
                </div>
            </div>
            <CustomButton type='close' onClick={() => router.push('/')}>Close</CustomButton>
        </PubLayout>
    );
}

export default ExploreTarotPage;
