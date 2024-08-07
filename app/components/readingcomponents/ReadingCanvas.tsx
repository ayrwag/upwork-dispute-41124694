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
import Scene from './Scene';
import { NewCardDetail } from '@/app/types/animationData';

type cardDetail = CardDetail & CardDetailExtension;

const ReadingCanvas: React.FC<ReadingCanvasProps> = ({ 
  reading, 
  layout,
  onRequestInterpretation,
  onNavigate,
  onCloseReading,
  error=undefined
}) => {
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [isNewAnimating, setIsNewAnimating] = useState<boolean>(false);
  const [isPolling, setIsPolling] = useState<boolean>(false);
  const [uiCardDetails, setUiCardDetails] = useState<cardDetail[]>([]);
  const [newUiCardDetails, setNewUiCardDetails] = useState<NewCardDetail[]>([]);
  const previousLengthRef = useRef(0);
  const [lengthChanged, setLengthChanged] = useState<boolean>(false);
  const [temp, setTemp] = useState<NewCardDetail[] | null>(null);

  useEffect(() => {
    const currentLength = reading.readingstages.length;
    if (currentLength !== previousLengthRef.current) {
      previousLengthRef.current = currentLength;
      setLengthChanged(true);
    }
  }, [reading.readingstages]);

  useEffect(() => {
    console.log('Temp log says:', temp);
  }, [temp]);

  useMemo(() => {
    if (!lengthChanged || !reading || !reading.readingstages || !layout || !layout.Stages) return [];
    const latestStageIndex = reading.readingstages.length - 1;

    // Old animation system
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

    // New animation system
    const newInitialUiCardDetails = reading.readingstages
      .sort((a, b) => a.position - b.position)
      .reduce<NewCardDetail[]>((acc, currentStage) => {
        const extendedCardDetails = currentStage.cardDetails.map(cardDetail => {
          return {
            ...cardDetail,
            key: `${Math.abs(cardDetail.cardId)}-${currentStage.position}`,
            source: `/decks/${reading.folder}/${cardDetail.cardImageLink}`,
            initial: { x: 0, y: 0, z:0, h: 0, w: 0, r: 0, o: 0 },
            duration: 0,
            animation: { t: [], x: [], y: [], z: [], r: [], o: [], h: [], w: [] },
            flipStates: [],
            flipTimer: [],
            flag: false
          };
        });
        return [...acc, ...extendedCardDetails];
      }, []);

      const newUpdatedUiCardDetails = newInitialUiCardDetails.map((cardDetail, index) => {
        layout.Stages.forEach((stage, stageIndex) => {
          console.log('Processing stage:', stageIndex);
          if (stageIndex <= latestStageIndex) {
            console.log('This is a current stage. Comparing stage.StageCards.uiid with index:', stage.StageCards, index);
            const stageCard = stage.StageCards.find(card => card.uiid === index);
            console.log('Found card:', stageCard);
            if (stageCard && stageCard.Animation) {
              console.log('This card has animation properties.', stageCard.Animation);
              cardDetail.initial = {
                x: stageCard.Animation.initialx ?? 0,
                y: stageCard.Animation.initialy ?? 0,
                z: stageCard.Animation.initialz ?? 0,
                r: stageCard.Animation.initialr ?? 0,
                h: stageCard.Animation.initialheight ?? 0,
                w: stageCard.Animation.initialwidth ?? 0,
                o: stageCard.Animation.initialopacity ?? 1
              };
              cardDetail.duration = stageCard.Animation.duration ?? 0;
              
              type AnimationProp = 'x' | 'y' | 'z' | 'r' | 'h' | 'w' | 'o';
              
              cardDetail.animation = {
                t: stageCard.Animation.animationtimes ?? [],
                x: stageCard.Animation.animationxpositions ?? [],
                y: stageCard.Animation.animationypositions ?? [],
                z: stageCard.Animation.animationzpositions ?? [],
                r: stageCard.Animation.animationrotations ?? [],
                h: stageCard.Animation.animationheights ?? [],
                w: stageCard.Animation.animationwidths ?? [],
                o: stageCard.Animation.animationopacities ?? []
              };
              cardDetail.flipStates = stageCard.Animation.flipstates;
              cardDetail.flipTimer = stageCard.Animation.fliptimer;
              cardDetail.duration = stageCard.Animation.duration;
              console.log('Setting flag for card:', stageIndex, latestStageIndex);
        
              // Get the length of the time array
              const animationLength = cardDetail.animation.t.length;
      
              // Helper function to create an array filled with a value
              const createFilledArray = (value: number, length: number): number[] => Array(length).fill(value);
      
              // For each property, if it's empty, fill it with the initial value
              (['x', 'y', 'z', 'r', 'h', 'w', 'o'] as AnimationProp[]).forEach(prop => {
                const animationProp = cardDetail.animation[prop];
                if (Array.isArray(animationProp) && animationProp.length === 0) {
                  cardDetail.animation[prop] = createFilledArray(cardDetail.initial[prop] ? cardDetail.initial[prop] : 0, animationLength);
                }
              });
      
              cardDetail.flipStates = stageCard.Animation.flipstates ?? [];
              cardDetail.flipTimer = stageCard.Animation.fliptimer ?? [];
              cardDetail.flag = stageIndex === latestStageIndex;
            }
          } else {
            console.log('Skipping future stage:', stageIndex);
            }
        });
        return cardDetail;
      });

    const deepCopyNewInitialUiCardDetails = JSON.parse(JSON.stringify(newUpdatedUiCardDetails));
    setTemp(deepCopyNewInitialUiCardDetails);

    setNewUiCardDetails(newUpdatedUiCardDetails);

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

  const handleNewAnimationComplete = React.useCallback(() => {
    setIsNewAnimating(false);
  }, []);

  const getDisplayKeywords = (keywords: string | undefined) => {
    const keywordList = keywords ? keywords.split(", ") : [];
    const halfKeywords = keywordList.slice(0, Math.floor(keywordList.length / 2)).join(", ");
    return halfKeywords || '';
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

  const handleNavigate = (stageId: number) => {
    setIsAnimating(true);
    setIsNewAnimating(true);
    onNavigate(stageId);
  };

  const interpretationOutput = getInterpretationOutput();
  const isVisible = interpretationOutput !== '';

  return (
    <div className={styles.gridContainer}>
      <div className={styles.topSection}>
        <ReadingActionsComponent
          layout={layout}
          reading={reading}
          isAnimating={isAnimating || isNewAnimating}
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
          {layout?.Stages[reading.readingstages.length - 1] && (
            <Scene
              cardAnimations={newUiCardDetails}
              headerHeight={0}
              footerHeight={0}
              backSrc={`/decks/${reading.folder}/${reading.deckBackImage}`}
              onAnimationsComplete={handleNewAnimationComplete}
            />
          )}
            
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
