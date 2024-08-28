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
import ThreeColumnSection from '../components/ThreeColumnSectionComponent';
import CustomButton from '../components/CustomButton';
import { ValidateCtaToast } from '../components/ValidateCtaToast';
import Link from 'next/link';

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
                    <div className={styles.loginSignup}>
                        <LoginOrSignup />
                    </div>
                </>
            )}
            <div className={styles.contentContainer}>
                <div className={styles.content}>
                    <h1>Explore Tarot</h1>
                </div>
                <div className={styles.article}>
                    <Section
                        title='Welcome to Explore Tarot'
                        imgSrc='/explore/aalogowithclouds.png'
                        imgAlt='logo'
                        backgroundImage='/explore/banner.png'
                        backgroundColor="#f0f0f0"
                        backgroundOpacity={0.6}
                        spacingBelow="none"
                        roundedCorners="both"
                    >
                        <p>Welcome to Explore Tarot at Atmospheric Arcana, where the timeless tradition of Tarot meets innovative interpretation. This section
                        of our site is dedicated to introducing you to the world of Tarot, providing a foundational understanding of its history, symbolism,
                        and uses, while also highlighting how Atmospheric Arcana reinterprets this mystical tool with a unique twist that integrates weather
                        phenomena into the fabric of each reading.</p>
                        <p className={styles.linkText}><br />If you have a specific question regarding our site or need more in-depth information, try our <Link className={styles.link} href='/help'>Help section.</Link></p>
                    </Section>
                    <Section title="History of Tarot" imgSrc="/explore/tradtarotcards2.png" imgSize='small' imgAlt="History of Tarot" imgPosition="center" backgroundColor="#f0f0f0" spacingBelow="none" roundedCorners="both" backgroundOpacity={0.28}>
                        <p>Tarot has been used for centuries by spiritualists seeking guidance through life&apos;s journey. At the beginning (1425), Duke Filippo Maria Visconti of Milan commissioned an allegorical card game
                            based on virtues and temptations. Since then, Tarot has become a spiritual beacon, leaving an imprint on cultures around the globe and the common bicycle deck!
                        </p>
                    </Section>
                    <Section title="Our Unique Approach" imgSrc="/explore/cloudshadow5.png" imgAlt="Our Unique Approach" imgPosition="center" backgroundImage='/explore/rainblue1.png' backgroundColor="#f0f0f0" spacingBelow="none" roundedCorners="top" backgroundOpacity={0.6}>
                        <p>At Atmospheric Arcana we honor the tradition of Tarot-driven guidance with our own twist- bringing Tarot to the earth and sky. Weather often behaves and looks like how we feel. Drawing comparisons with weather and using 
                        A.I., Atmospheric Arcana aims to provide a comprehensive platform that not only educates but also inspires visitors to integrate the wisdom of Tarot into their daily life, with the added dimension of atmospheric insights.</p>
                    </Section>
                    <ThreeColumnSection
                        columns={[
                            { 
                                type: 'text', 
                                header: 'Daily Outlook',
                                content: 'Daily Outlook is the place to go for daily guidance and enrichment to your self-care practice for new personal insights. Memberships receive a daily free 3-card forecast.',
                                button: { text: 'Daily Outlook', onClick: () => router.push('/do') }
                            },
                            { 
                                type: 'image', 
                                content: '/explore/tradtarotcards1.png', 
                                alt: 'Example Image' 
                            },
                            { 
                                type: 'text', 
                                header: 'Collective Forecast',
                                content: 'Collective Forecast reveals the daily “collective” card to foster deeper connections within ourselves, our communities, and all of Atmospheric Arcana&apos;s users around the world.',
                                button: { text: 'Collective', onClick: () => router.push('/community') }
                            }
                        ]}
                        backgroundColor="#f0f0f0"
                        backgroundOpacity={0.6}
                        spacingBelow="none"
                        roundedCorners="bottom"
                        extraPadding={20}
                    />
                    <Section title="Tarot Marketplace" imgSrc="/explore/Sparklehands.png" imgSize='small' imgAlt="Tarot Marketplace" imgPosition="center" backgroundColor="#f0f0f0" spacingBelow="none" roundedCorners="top" backgroundOpacity={0.28}>
                        <p>Tarot Marketplace allows you to choose among traditional and dynamic Tarot spreads for more in-depth readings with specificity on relationships, the future, the past, and the present.</p>
                        <CustomButton type='action' onClick={() => router.push('/market')}>Tarot Marketplace</CustomButton>
                    </Section>
                    <Section title="My Tarot Journey" imgSrc="/explore/pathstone.png" imgAlt="My Tarot Journey" imgPosition="left" backgroundColor="#f0f0f0" spacingBelow="none" roundedCorners="both" backgroundOpacity={0.6}>
                        <p>Lots to do at My Tarot Journey! This section archives your readings for enhanced intro- and retrospection. You can find your account details, 
                        analytics, and visual graphs around your personal reading history and Tarot journey on this site. Membership options and Cloud Coins are available 
                        for purchase on this page.</p>
                        <CustomButton type='action' onClick={() => router.push('/myjourney')}>My Tarot Journey</CustomButton>
                    </Section>
                    <Section title="Fun! And Quizzes!" imgSrc="/explore/fire.png" imgAlt="Fun! And Quizzes!" imgPosition="right" backgroundColor="#f0f0f0" spacingBelow="none" roundedCorners="both" backgroundOpacity={0.28}>
                        <p>Fun! And Quizzes! Is under construction and we can&apos;t wait to reveal the fun Tarot adjacent activities and resources available to our users and members.</p>
                        <CustomButton type='action' onClick={() => router.push('/fun')}>Fun! And Quizzes!</CustomButton>
                    </Section>


                    <ThreeColumnSection
                        columns={[
                            { 
                                type: 'image', 
                                content: '/explore/help.png', 
                                alt: 'Help' 
                            },
                            { 
                                type: 'children',
                                header: 'Help',
                            },
                            { 
                                type: 'image', 
                                content: '/explore/help.png', 
                                alt: 'Help' 
                            }
                        ]}
                        backgroundColor="#f0f0f0"
                        backgroundOpacity={0.6}
                        spacingBelow="none"
                        roundedCorners="both"
                        imageWidth={210}
                        imageHeight={180}
                        extraPadding={20}
                    >
                        <p>If you have any questions, have a look at our extensive help section!</p>
                        <p>&nbsp;</p>
                        <CustomButton onClick={() => router.push('/help')}>Help</CustomButton>
                    </ThreeColumnSection>
                    <Section title="About Us" imgSrc="/explore/forestscene.png" imgAlt="About us" imgPosition="center" backgroundColor="#f0f0f0" spacingBelow="none" roundedCorners="both" backgroundOpacity={0.28}>
                        <p>At the intersection of technology and intuition, you find us!</p>
                    </Section>
                </div>
            </div>
            <div>
                <ValidateCtaToast showOnLoad={user?.isEmailVerified === false} />
            </div>
            <CustomButton type='close' onClick={() => router.push('/')}>Close</CustomButton>
        </PubLayout>
    );
}

export default ExploreTarotPage;
