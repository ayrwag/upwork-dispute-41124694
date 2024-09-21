// app/fun/page.tsx
'use client';
import { useUserStore } from '../store/userStore';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import PubLayout from '../components/PubLayout';
import styles from '../components/AALayout.module.css';
import TopStatusBar from '../components/TopStatusBar';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';

const FunPage = () => {
    const user = useUserStore((state) => state.user);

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
                    <ul>
                        <li>
                            <strong>Daily Horoscope:</strong> Start each day with a cosmic guide to help you
                            navigate life&apos;s twists and turns. Personalized to your zodiac sign, it&apos;ll 
                            provide daily insights on love, career, and well-being.
                        </li>
                        <li>
                            <strong>Birth Chart Analysis:</strong> Curious about what the stars say about you? 
                            Our detailed birth chart analysis will reveal your astrological blueprint, offering 
                            deep insights into your personality and potential.
                        </li>
                        <li>
                            <strong>Memory Games:</strong> Sharpen your memory and challenge yourself with fun, 
                            engaging games designed to boost your mental agility and test your recall skills.
                        </li>
                        <li>
                            <strong>Tarot Intuition Games:</strong> Tap into your intuition and strengthen your 
                            connection with the Tarot. These interactive games will help you develop your 
                            interpretive skills and enhance your tarot reading abilities.
                        </li>
                    </ul>
                    <p>
                        And that&apos;s just the beginning! We have plenty more planned to keep things exciting. Whether 
                        you&apos;re a seasoned practitioner or just starting your journey, these features are designed 
                        to enhance your personal growth and provide entertainment along the way.
                    </p>
                    <p>
                        <strong>Check back here for more updates soon!</strong> We&apos;re working hard to make sure 
                        these features are as engaging and insightful as possible.
                    </p>
                    <p>&nbsp;</p>
                </div>
            </div>
        </PubLayout>
    );
}

export default FunPage;
