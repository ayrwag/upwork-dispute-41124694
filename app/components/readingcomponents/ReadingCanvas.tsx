// ReadingCanvas.tsx
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { ReadingCanvasProps } from '../../types/ReadingCanvasProps';
import { AnimateGroup } from "react-simple-animate";
import ReadingInterpretationComponent from './ReadingInterpretationComponent';
import ReadingActionsComponent from './ReadingActionsComponent';
import { CardDetail } from '../../types/reading';
import PlaceholdersRendererComponent from './PlaceholdersRendererComponent';
import CardDetailExtension from '../../types/cardDetailExtension';
import AnimatedCardsComponent from './AnimatedCardsComponent';
import StaticCardsComponent from './StaticCardsComponent';
import ErrorComponent from '../ErrorComponent';
import styles from '../ReadingLayout.module.css';

const ReadingCanvas: React.FC<ReadingCanvasProps> = ({ 
  reading, 
  layout,
  onRequestInterpretation,
  onNavigate,
  onCloseReading,
  error=undefined
}) => {
  type cardDetail = CardDetail & CardDetailExtension;
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [isPolling, setIsPolling] = useState<boolean>(false);
  const [uiCardDetails, setUiCardDetails] = useState<cardDetail[]>([]);
  const previousLengthRef = useRef(0);
  const [lengthChanged, setLengthChanged] = useState<boolean>(false);

  useEffect(() => {
    const currentLength = reading.readingstages.length;
    if (currentLength !== previousLengthRef.current) {
      previousLengthRef.current = currentLength;
      setLengthChanged(true);
    }
  }, [reading.readingstages]); 

  useMemo(() => {
    if (!lengthChanged || !reading || !reading.readingstages || !layout || !layout.Stages) return [];
    const latestStageIndex = reading.readingstages.length - 1;
    const initialUiCardDetails = reading.readingstages
      .sort((a, b) => a.position - b.position)
      .reduce<cardDetail[]>((acc, currentStage) => {
      const extendedCardDetails = currentStage.cardDetails.map(cardDetail => ({
        ...cardDetail,
        key: `${Math.abs(cardDetail.cardId)}-${currentStage.position}`,
        source: `/decks/${reading.folder}/${cardDetail.cardImageLink}`,
        isAnimated: false,
        stylestart: {},
        styleend: {},
        animationDuration: 0,
        sequence: 0
      }));
      return [...acc, ...extendedCardDetails];
    }, []);

    const updatedUiCardDetails = initialUiCardDetails.map((cardDetail, index) => {
      layout.Stages.forEach((stage, stageIndex) => {
        if (stageIndex <= latestStageIndex) {
          stage.StageCards.forEach(stageCard => {
            if (index === stageCard.uiid) {
              cardDetail.styleend = stageCard.styleend as React.CSSProperties;
              if (stageIndex === latestStageIndex) {
                cardDetail.stylestart = stageCard.stylestart as React.CSSProperties;
                cardDetail.animationDuration = stageCard.animationduration;
                cardDetail.isAnimated = true;
                cardDetail.sequence = stageCard.sequence;
              }
            }
          });
        }
      });
      return cardDetail;
    });
    setUiCardDetails(updatedUiCardDetails);
  }, [lengthChanged, reading, layout]);

  useEffect(() => {
    if (uiCardDetails.length === 0) return;
    setLengthChanged(false);
    if (uiCardDetails.some(card => card.isAnimated)) {
      setIsAnimating(true);
    } else {
      setIsAnimating(false);
    }
  }, [uiCardDetails]);

  useEffect(() => {
    if (!reading || !reading.readingstages || !layout || !layout.Stages) return;
    const latestStageIndex = reading.readingstages.length - 1;
    const currentInterpretation = reading.readingstages[latestStageIndex].interpretation;
    if (currentInterpretation.interpretationid && currentInterpretation.status.trim().toLowerCase() !== 'complete') {
      setIsPolling(true);
    } else {
      setIsPolling(false);
    }
  }, [reading, layout]);

  const handleAnimationComplete = React.useCallback(() => {
    setIsAnimating(false);
  }, []);

  const getDisplayKeywords = (keywords: string | undefined) => {
    const keywordList = keywords ? keywords.split(", ") : [];
    const halfKeywords = keywordList.slice(0, Math.floor(keywordList.length / 2)).join(", ");
    const result = halfKeywords ? halfKeywords : '';
    return (result);
  };

  const getInterpretationOutput = (): string => {
    const currentInterpretation = reading.readingstages[reading.readingstages.length - 1].interpretation;
    if (currentInterpretation.interpretationid) {
      if (currentInterpretation.status === 'Complete') {
        const displayKeywords = getDisplayKeywords(currentInterpretation.keywords);
        const keywordOutput = displayKeywords ? '\nKeywords: ' + displayKeywords : '';
        return (currentInterpretation.interpretation + keywordOutput) || '';
      } else {
        return 'skeleton';
      }
    } else {
      return '';
    }
  };

  // Wrap onNavigate: set isAnimating true to disable buttons
  const handleNavigate = (stageId: number) => {
    setIsAnimating(true);
    onNavigate(stageId);
  };

  const interpretationOutput = getInterpretationOutput();
  const isVisible = interpretationOutput !== ''; // && interpretationOutput !== 'skeleton';

  return (
    <div className={styles.gridContainer}>
      <div className={styles.topSection}>
        <ReadingActionsComponent
          layout={layout}
          reading={reading}
          isAnimating={isAnimating}
          isPolling={isPolling}
          onNavigate={handleNavigate}
          onRequestInterpretation={onRequestInterpretation}
          onCloseReading={onCloseReading}
        />
      </div>
      <div className={`${styles.rightSection} ${isVisible ? styles.visible : ''}`}>
        <ReadingInterpretationComponent output={interpretationOutput} />
      </div>
      <div className={styles.leftSection}>
        <div className={styles.canvasContent}>
          <PlaceholdersRendererComponent reading={reading} layout={layout} />
          {reading && reading.readingstages && (
            <AnimateGroup play={true}>
              <StaticCardsComponent
                cards={uiCardDetails.filter(item => !item.isAnimated)}
                cardHeight={reading.cardheight}
                cardWidth={reading.cardwidth}
              />
              <AnimatedCardsComponent
                cards={uiCardDetails.filter(item => item.isAnimated)}
                cardHeight={reading.cardheight}
                cardWidth={reading.cardwidth}
                onComplete={handleAnimationComplete}
              />
            </AnimateGroup>
          )}
          {error && (
            <div className={styles.readingerror}>
              <ErrorComponent
                error={error}
                onButtonClick={onCloseReading}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReadingCanvas;
