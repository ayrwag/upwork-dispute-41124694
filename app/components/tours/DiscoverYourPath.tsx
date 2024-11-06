// app/components/tours/DiscoverYourPath.tsx
import React from 'react';
import { Sparkles, CloudRain, Eye, Heart } from 'lucide-react';
import styles from './DiscoverYourPath.module.css';
import CreateAccountButton from '../CreateAccountButton';

const features = [
    { icon: <CloudRain className={styles.iconMedium} />, text: "Daily Outlook Readings" },
    { icon: <Eye className={styles.iconMedium} />, text: "Personalized Tarot Readings" },
    { icon: <Heart className={styles.iconMedium} />, text: "Favorite and Shared Readings" },
];

const benefitsList = [
    { text: "Daily Reading with LLM-Powered Insights" },
    { text: "Exclusive Subscriber-Only Content" },
    { text: "Participate in Community Shared Readings" },
    { text: "Track Your Personalized Reading History" },
];

const DiscoverYourPath: React.FC = () => (
    <div className={styles.container}>
        <div className={styles.premiumBanner}>
            <div className={styles.bannerContent}>
                <Sparkles className={styles.iconSmall} />
                <span>Experience Atmospheric Arcana&apos;s Unique Tarot and Weather Insights</span>
                <Sparkles className={styles.iconSmall} />
            </div>
        </div>

        <div className={styles.mainContentArea}>
            <div className={styles.headerSection}>
                <h1 className={styles.headerTitle}>
                    Discover Your Path with Atmospheric Arcana
                </h1>
                <p className={styles.headerSubtitle}>
                    Explore the unique blend of tarot and weather insights to deepen your understanding and self-discovery.
                </p>
            </div>

            <div className={styles.featuresBar}>
                {features.map((feature, index) => (
                    <div key={index} className={styles.featureItem}>
                        {feature.icon}
                        <span>{feature.text}</span>
                    </div>
                ))}
            </div>

            <div className={styles.callToActionSection}>
                <div className={styles.callToActionContent}>
                    <h2 className={styles.callToActionTitle}>
                        Begin Your Personal Journey Today!
                    </h2>
                    <p className={styles.callToActionSubtitle}>
                        Create your account to access personalized insights:
                    </p>
                    <div className={styles.featuresList}>
                        {benefitsList.map((benefit, index) => (
                            <div key={index} className={styles.featureItem}>
                                <Sparkles className={styles.iconMedium} />
                                <span>{benefit.text}</span>
                            </div>
                        ))}
                    </div>
                    <div className={styles.buttonContainer}>
                        <CreateAccountButton />
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export default DiscoverYourPath;
