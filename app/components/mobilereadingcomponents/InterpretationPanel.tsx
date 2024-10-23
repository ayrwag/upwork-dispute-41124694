// app/components/mobilereadingcomponents/InterpretationPanel.tsx
'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './InterpretationPanel.module.css';
import { Reading, Layout } from '@/app/types';
import CustomButton from '../CustomButton';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface InterpretationPanelProps {
  reading: Reading | null;
  layout: Layout | null;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onRequestInterpretation: () => void;
  isRequestingInterpretation: boolean;
  interpretationMode: 'Unavailable' | 'Available' | 'Pending' | 'Current';
}

const InterpretationPanel: React.FC<InterpretationPanelProps> = ({
  reading,
  layout,
  isOpen,
  onOpen,
  onClose,
  onRequestInterpretation,
  isRequestingInterpretation,
  interpretationMode
}) => {
  const [hasOpened, setHasOpened] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setHasOpened(true);
    } else if (interpretationMode === 'Pending') {
      setHasOpened(false);
    }
  }, [isOpen, interpretationMode]);
  
  const renderPriorInterpretations = () => {
    if (!reading || !layout) return null;

    const lastPastStageIndex = reading.readingstages.length - 2;
    if (lastPastStageIndex < 0) return null;

    // Check if there are any prior interpretations
    const hasPriorInterpretations = reading.readingstages
      .slice(0, lastPastStageIndex)
      .some(stage => stage.interpretation?.interpretation);

    if (!hasPriorInterpretations) return null;

    return (
      <Accordion type="single" collapsible className={styles.accordion}>
        {reading.readingstages.slice(0, lastPastStageIndex).map((stage, index) => (
          stage.interpretation?.interpretation ? (
            <AccordionItem key={index} value={`${index}`}>
              <AccordionTrigger className={styles.interpretationHeader}>
                Interpretation for {layout.Stages[index]?.name}
              </AccordionTrigger>
              <AccordionContent className={styles.interpretationContent}>
                <p>{stage.interpretation.interpretation}</p>
              </AccordionContent>
            </AccordionItem>
          ) : null
        ))}
      </Accordion>
    );
  };

    // Check if the current reading stage has an interpretation
    const hasCurrentStageInterpretation = (): boolean => {
      if (!reading) return false;
      const currentStageIndex = reading.readingstages.length - 1;
      return !!reading.readingstages[currentStageIndex]?.interpretation?.interpretation;
    };
  
  // Render the spinner, crystal ball, and any other loader components
  const renderIconAndLoaders = () => {
    const currentStageIndex = reading?.readingstages.length ? reading.readingstages.length - 1 : 0;
    const interpretationType = layout?.Stages[currentStageIndex]?.interpretationtype ?? 'None';
    return (
      <div className={styles.iconLoaderContainer}>
        <Image
          src="/icons/crystalball.svg"
          alt="Interpretation Icon"
          width={24}
          height={24}
          className={`${styles.interpretationIcon} ${
            !hasOpened && hasCurrentStageInterpretation() ? styles.attentionGrabbingIcon : ''
          }`}
        />
        {(!hasOpened || interpretationType === 'Terminus') && interpretationMode === 'Available' && (
          <div className={styles.goldCircle}></div>
        )}
        {interpretationMode === 'Pending' && (
          <div className={styles.pendingSpinner} />
        )}
        {!hasOpened && hasCurrentStageInterpretation() && interpretationMode === 'Current' && (
          <div className={styles.currentSpinner}></div>
        )}
      </div>
    );
  };
  // Render the content of the panel based on the interpretation mode
  const renderPanelContent = () => {
    if (!reading || !layout) return null;

    const currentStageIndex = reading.readingstages.length - 1;

    switch (interpretationMode) {
      case 'Pending':
        return (
          <>
            <div className={styles.loadingContainer}>
              <p>Fetching interpretation...</p>
              <Skeleton className={styles.loadingSkeleton} />
            </div>
            {renderPriorInterpretations()}
          </>
        );
      case 'Current':
        return (
          <>
            <div className={styles.interpretationContent}>
              <h3>{layout?.Stages[currentStageIndex]?.name}</h3>
              <p>{reading?.readingstages[currentStageIndex]?.interpretation?.interpretation}</p>
            </div>
            {renderPriorInterpretations()}
          </>
        );
      case 'Available':
        return (
          <CustomButton
            type='action'
            onClick={onRequestInterpretation}
            overrideStyles={{ width: '100%' }}
          >
            Request Interpretation
          </CustomButton>
        );
      case 'Unavailable':
      default:
        return (
          <>
            <p className={styles.defaultText}>
              You will be able to request an interpretation once the reading reaches a stage that allows it. 
              Interpretations provide deeper insight into the cards and their meanings within your reading.
            </p>
            {renderPriorInterpretations()}
          </>
        );
    }
  };

  return (
    <>
      <button
        className={`${styles.interpretationButton} ${isOpen ? styles.openButton : styles.closedButton}`}
        onClick={isOpen ? onClose : onOpen}
      >
        {isOpen ? (
          <span className={styles.closeIcon}>&times;</span>
        ) : (
          <div className={styles.iconLoaderContainer}>
            {renderIconAndLoaders()}
          </div>
        )}
      </button>
      <div className={`${styles.interpretationPanel} ${isOpen ? styles.openPanel : styles.closedPanel}`}>
        <div className={styles.panelContent}>
          {renderPanelContent()}
        </div>
      </div>
    </>
  );
};

export default InterpretationPanel;
