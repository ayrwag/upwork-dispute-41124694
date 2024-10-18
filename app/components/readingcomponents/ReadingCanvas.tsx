// ReadingCanvas.tsx
'use client';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createRenderableCards, createRenderablePlaceholders, createRenderableStagePlaceholders } from '@/lib/utils';
import { ReadingCanvasProps } from '../../types/ReadingCanvasProps';
import ReadingInterpretationComponent from './ReadingInterpretationComponent';
import ReadingActionsComponent from './ReadingActionsComponent';
import ErrorComponent from '../ErrorComponent';
import styles from '../ReadingLayout.module.css';
import Scene from './Scene';
import { GraphicsData } from '@/app/types/animationData';

const ReadingCanvas: React.FC<ReadingCanvasProps> = ({ 
  reading, 
  layout,
  isOld = false,
  onRequestInterpretation,
  onNavigate, 
  onCloseReading,
  error=undefined
}) => {
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [isPolling, setIsPolling] = useState<boolean>(false);
  const previousLengthRef = useRef(0);
  const [lengthChanged, setLengthChanged] = useState<boolean>(false);
  const [renderableCards, setRenderableCards] = useState<GraphicsData[]>([]);
  const [renderablePlaceholders, setRenderablePlaceholders] = useState<GraphicsData[]>([]);
  const [renderableStagePlaceholders, setRenderableStagePlaceholders] = useState<GraphicsData[]>([]);
  const [isFetching, setIsFetching] = useState<boolean>(true);

  useEffect(() => {
    const currentLength = reading.readingstages.length;
    if (currentLength !== previousLengthRef.current) {
      previousLengthRef.current = currentLength;
      setLengthChanged(true);
    }
  }, [reading.readingstages]);

  useMemo(() => {
    if (!lengthChanged || !reading || !reading.readingstages || !layout || !layout.Stages) return [];
    const convertedCards = createRenderableCards(layout, reading);
    setRenderableCards(convertedCards);
    const stagePlaceholders = createRenderableStagePlaceholders(layout, reading);
    setRenderableStagePlaceholders(stagePlaceholders);
}, [lengthChanged, reading, layout]);

  useEffect(() => {
    if (reading && layout) {
      setIsFetching(false);
      const placeholders = createRenderablePlaceholders(layout, reading);
      setRenderablePlaceholders(placeholders);
      const latestStageIndex = reading.readingstages.length - 1;
      const currentInterpretation = reading.readingstages[latestStageIndex].interpretation;
      if (currentInterpretation.interpretationid && currentInterpretation.status.trim().toLowerCase() !== 'complete') {
        setIsPolling(true);
      } else {
        setIsPolling(false);
      }
    }
  }, [reading, layout]);

  const handleAnimationComplete = React.useCallback(() => {
    setIsAnimating(false);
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
    setIsFetching(true);
    onNavigate(stageId);
  };

  const interpretationOutput = getInterpretationOutput();
  const isVisible = interpretationOutput !== '';

  const renderList = renderableCards.concat(renderablePlaceholders).concat(renderableStagePlaceholders);

  return (
    <div className={styles.gridContainer}>
      <div className={styles.topSection}>
        <ReadingActionsComponent
          layout={layout}
          reading={reading}
          isAnimating={isAnimating}
          isPolling={isPolling}
          isFetching={isFetching}
          isOld={isOld}
          onNavigate={handleNavigate}
          onRequestInterpretation={onRequestInterpretation}
          onCloseReading={onCloseReading}
        />
      </div>
      <div className={`${styles.rightSection} ${isVisible ? styles.visible : ''}`}>
        <ReadingInterpretationComponent output={interpretationOutput} />
      </div>
      <div className={styles.leftSection}>
        <div id='canvasContent' className={styles.canvasContent}>
          {layout?.Stages[reading.readingstages.length - 1] && (
            <Scene
              renderList={renderList}
              onAnimationsComplete={handleAnimationComplete}
            />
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
