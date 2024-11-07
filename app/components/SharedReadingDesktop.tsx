// app/components/SharedReadingDesktop.tsx
import React from 'react';
import Image from 'next/image';
import { Reading, Layout, SharedReading } from '@/app/types';
import styles from './SharedReadingDesktop.module.css';
import { useUserStore } from '@/app/store/userStore';
import CreateAccountButton from './CreateAccountButton';
import DiscoverYourPath from './tours/DiscoverYourPath';

interface SharedReadingDesktopProps {
    reading: Reading | null;
    layout: Layout | null;
    sharedReading: SharedReading | null;
    isLoading: boolean;
    isGeneric: boolean;
    referralCode: string;
}

const SharedReadingDesktop: React.FC<SharedReadingDesktopProps> = ({
    reading,
    layout,
    sharedReading,
    isLoading,
    isGeneric,
    referralCode
}) => {
    const user = useUserStore((state) => state.user);

    if (isLoading) {
        return <div className={styles.container}>Loading...</div>;
    }

    if (!reading || !layout || !sharedReading) {
        return <div className={styles.container}>Reading not found.</div>;
    }

    // Sort stages by position
    const sortedStages = [...reading.readingstages].sort((a, b) => a.position - b.position);

    // Group stages into sections (either single interpreted stage or group of non-interpreted stages)
    const sections: Array<Array<typeof sortedStages[0]>> = [];
    let currentGroup: Array<typeof sortedStages[0]> = [];

    sortedStages.forEach((stage, index) => {
        if (stage.interpretation?.interpretation) {
            // If we have accumulated any non-interpreted stages, add them as a group
            if (currentGroup.length > 0) {
                sections.push([...currentGroup]);
                currentGroup = [];
            }
            // Add the interpreted stage as its own section
            sections.push([stage]);
        } else {
            currentGroup.push(stage);
            // If this is the last stage and we have non-interpreted stages,
            // add the current group
            if (index === sortedStages.length - 1 && currentGroup.length > 0) {
                sections.push([...currentGroup]);
            }
        }
    });

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Shared Reading</h1>
                <p className={styles.subtitle}>
                    {layout.name} from {new Date(reading.timestamputc).toLocaleString()}
                </p>
            </div>

            <div className={styles.mainContent}>
            <div className={styles.layoutSection}>
                <div className={styles.layoutInfo}>
                    <div className={styles.layoutDescription}>
                        <h2 className={styles.layoutTitle}>About Atmospheric Arcana</h2>
                        <p>
                            Atmospheric Arcana merges the classic Tarot with weather phenomena 
                            for a unique reading experience. Our innovative approach provides 
                            personalized insights and daily guidance. 
                            {!user && ' Join us for an enlightening journey that combines Tarot with the natural world.'}
                        </p>
                        
                        <h2 className={styles.layoutTitle}>{layout.name}</h2>
                        <p>{new Date(reading.timestamputc).toLocaleString()}</p>
                        <p>{layout.description}</p>
                    </div>
                    <div className={styles.layoutImageContainer}>
                        <div className={styles.layoutImage}>
                            <Image
                                src='/clouds/cloudyback.png'
                                alt=''
                                priority
                                fill
                                className={styles.responsiveImage}
                            />
                            <div className={styles.imageOverlay}>
                                <Image
                                    src={`/layouts/${layout.thumbnail}`}
                                    alt={layout.name}
                                    priority
                                    className={styles.responsiveImage}
                                    width={400}
                                    height={240}
                                    sizes="(max-width: 600px) 80vw, (max-width: 1200px) 50vw, 33vw"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {!user && (
                        <div className={styles.accountSection}>
                            {referralCode && (
                                <p className={styles.referralCode}>
                                    A member has shared this reading with you! Use referral code <strong>{referralCode}</strong> to join.
                                </p>
                            )}
                            <CreateAccountButton />
                        </div>
                    )}
                </div>

                <div className={styles.readingContent}>
                    {sections.map((section, sectionIndex) => {
                        const hasInterpretation = section.length === 1 && section[0].interpretation?.interpretation;

                        if (hasInterpretation) {
                            // Render single interpreted stage
                            const stage = section[0];
                            return (
                                <React.Fragment key={`section-${sectionIndex}`}>
                                    {/* Cards are now rendered the same way as non-interpreted stages */}
                                    <div className={styles.cardGroupContainer}>
                                        {stage.cardDetails.map((card) => (
                                            <div key={card.cardId} className={styles.cardWrapper}>
                                                <Image
                                                    src={`/decks/${sharedReading.folder}/${card.cardImageLink}`}
                                                    alt={card.cardName}
                                                    width={200}
                                                    height={300}
                                                    priority={stage.position === 1}
                                                    className={styles.cardImage}
                                                />
                                                <p className={styles.cardName}>{card.cardName}</p>
                                            </div>
                                        ))}
                                    </div>
                                    
                                    {/* Interpretation box is now separate */}
                                    <div className={styles.interpretationSection}>
                                        <h3 className={styles.interpretationTitle}>
                                            Interpretation for Stage {stage.position}
                                        </h3>
                                        <p className={styles.interpretationText}>
                                            {stage.interpretation.interpretation}
                                        </p>
                                        {stage.interpretation.keywords && (
                                            <p className={styles.keywords}>
                                                <strong>Keywords:</strong> {
                                                    stage.interpretation.keywords
                                                        .split(',')
                                                        .slice(0, Math.ceil(stage.interpretation.keywords.split(',').length / 2))
                                                        .join(',')
                                                }
                                            </p>
                                        )}
                                    </div>
                                </React.Fragment>
                            );
                        } else {
                            // Render group of non-interpreted stages
                            return (
                                <div key={`section-${sectionIndex}`} className={styles.cardGroupContainer}>
                                    {section.flatMap(stage =>
                                        stage.cardDetails.map((card) => (
                                            <div key={card.cardId} className={styles.cardWrapper}>
                                                <Image
                                                    src={`/decks/${sharedReading.folder}/${card.cardImageLink}`}
                                                    alt={card.cardName}
                                                    width={200}
                                                    height={300}
                                                    className={styles.cardImage}
                                                    priority={stage.position === 1}
                                                />
                                                <p className={styles.cardName}>{card.cardName}</p>
                                            </div>
                                        ))
                                    )}
                                </div>
                            );
                        }
                    })}
                </div>
            </div>

            {!user && <DiscoverYourPath />}
        </div>
    );
};

export default SharedReadingDesktop;
