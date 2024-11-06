// app/reading/[id]/components/StagesDisplay.tsx
import React from 'react';
import Image from 'next/image';
import styles from '@/app/components/styles/Share.module.css';
import { Reading, ReadingStage, SharedReading } from '@/app/types';

interface StagesDisplayProps {
  reading: Reading | null;
  sharedReading: SharedReading | null;
  isGeneric: boolean;
}

const StagesDisplay: React.FC<StagesDisplayProps> = ({ reading, sharedReading, isGeneric }) => {
  if (!reading || !sharedReading) {
    return null;
  }

  // Sort stages by position
  const sortedStages = [...reading.readingstages].sort((a, b) => a.position - b.position);

  // Group stages into sections (either single interpreted stage or group of non-interpreted stages)
  const sections: Array<ReadingStage[]> = [];
  let currentGroup: ReadingStage[] = [];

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
      // If this is the last stage or the next stage has an interpretation,
      // add the current group
      if (index === sortedStages.length - 1 && currentGroup.length > 0) {
        sections.push([...currentGroup]);
      }
    }
  });

  return (
    <div className={styles.cardsAndInterpretationsWrapper}>
      {isGeneric && (
        <>
          <p className={styles.infoText}>I couldn&apos;t find that reading. Here is a sample of what you might find on Atmospheric Arcana.</p>
        </>
      )}
      {sections.map((section, sectionIndex) => {
        const hasInterpretation = section.length === 1 && section[0].interpretation?.interpretation;

        if (hasInterpretation) {
          // Render single interpreted stage
          const stage = section[0];
          return (
            <div key={`section-${sectionIndex}`} className={styles.stageWithInterpretationContainer}>
              <div className={styles.stageCardsContainer}>
                {stage.cardDetails.map((card) => (
                  <div key={card.cardId} className={styles.cardItem}>
                    <Image
                      src={`/decks/${sharedReading.folder}/${card.cardImageLink}`}
                      alt={card.cardName}
                      className={styles.cardImage}
                      width={200}
                      height={300}
                    />
                    <p className={styles.cardName}>{card.cardName}</p>
                  </div>
                ))}
              </div>
              <div className={styles.interpretationContainer}>
                <h3 className={styles.stageTitle}>Interpretation for Stage {stage.position}</h3>
                <p>{stage.interpretation.interpretation}</p>
                {stage.interpretation.keywords && (
                  <p className={styles.stageKeywords}>
                    <strong>Keywords:</strong> {stage.interpretation.keywords}
                  </p>
                )}
              </div>
            </div>
          );
        } else {
          // Render group of non-interpreted stages
          return (
            <div key={`section-${sectionIndex}`} className={styles.cardGroupContainer}>
              {section.map((stage) =>
                stage.cardDetails.map((card) => (
                  <div key={card.cardId} className={styles.cardItem}>
                    <Image
                      src={`/decks/${sharedReading.folder}/${card.cardImageLink}`}
                      alt={card.cardName}
                      className={styles.cardImage}
                      width={200}
                      height={300}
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
  );
};

export default StagesDisplay;
