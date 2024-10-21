// app/components/mobilereadingcomponents/InterpretationPanel.tsx
'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import styles from './InterpretationPanel.module.css';
import { Reading, Layout, CardDetail } from '@/app/types';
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

  const renderPanelContent = () => {
    if (!reading || !layout) return null;
    
    const currentStageIndex = reading?.readingstages.length - 1;
    
    switch (interpretationMode) {
      case 'Pending':
        return (
          <div className={styles.loadingContainer}>
            <p>Fetching interpretation...</p>
            <Skeleton className="h-[245px] w-[245px] rounded-x1" />
          </div>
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
            onClick={() => {
              onRequestInterpretation();
            }}
            overrideStyles={{ width: '100%' }}
          >
            Request Interpretation
          </CustomButton>
        );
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
          <Image
            src="/icons/book-open.svg"
            alt="Interpretation Icon"
            width={24}
            height={24}
          />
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
