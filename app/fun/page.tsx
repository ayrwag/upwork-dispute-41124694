// app/fun/page.tsx
'use client';
import { useUserStore } from '../store/userStore';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import PubLayout from '../components/PubLayout';
import styles from '../components/AALayout.module.css';
import pageStyles from './FunPage.module.css';
import TopStatusBar from '../components/TopStatusBar';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';
import JourneyItem from '../components/JourneyItem';
import CustomButton from '../components/CustomButton';
import { useRouter } from 'next/navigation';

const FunPage = () => {
    const user = useUserStore((state) => state.user);
    const router = useRouter();

    return (
        <PubLayout>
            <BreadcrumbComponent location="Fun" />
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
                    <h1>Fun and Games</h1>
                    <h2>Exciting New Features Are on the Way!</h2>
                    <p>
                        We&apos;re thrilled to be building a set of fun, interactive tools that will take your 
                        experience to the next level. Here&apos;s a sneak peek at what&apos;s coming soon:
                    </p>
                </div>

                <div className={pageStyles.mainContainer}>
                    <JourneyItem
                        imageSrc="/icons/funandgames.png"
                        title="Daily Horoscope"
                        description="Start each day with a cosmic guide to help you navigate life's twists and turns."
                        url={'/horoscope'}
                    />
                    <JourneyItem
                        imageSrc="/icons/funandgames.png"
                        title="Birth Chart Analysis"
                        description="Curious about what the stars say about you? Our detailed birth chart analysis reveals your astrological blueprint."
                        url={'/natalchart'}
                    />
                    <JourneyItem
                        imageSrc="/icons/funandgames.png"
                        title="Memory Games"
                        description="Sharpen your memory and challenge yourself with fun games to boost mental agility and test recall skills."
                        url={''}
                    />
                    <JourneyItem
                        imageSrc="/icons/funandgames.png"
                        title="Tarot Intuition Games"
                        description="Tap into your intuition and strengthen your connection with Tarot through interactive games."
                        url={''}
                    />
                </div>

                <div className={styles.content}>
                    <p>And that&apos;s just the beginning! We have plenty more planned to keep things exciting. Whether you&apos;re a seasoned practitioner or just starting your journey, these features are designed to enhance your personal growth and provide entertainment along the way.</p>
                    <p><strong>Check back here for more updates soon!</strong> We&apos;re working hard to make sure these features are as engaging and insightful as possible.</p>
                </div>
            </div>
            <CustomButton type='close' onClick={() => router.back()}>
                Close
            </CustomButton>
        </PubLayout>
    );
};

export default FunPage;
