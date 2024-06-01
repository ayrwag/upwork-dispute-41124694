// ReadingActionsComponent.tsx
import React from 'react';
import { Layout, Stage, StageCost } from '../../types/layout';
import { useUserStore } from '../../store/userStore';
import { Reading } from '../../types';
import CostBadgeComponent from './CostBadgeComponent';
import TwoCards from '../../../public/icons/two_cards_sm.svg';
import styles from '../ReadingLayout.module.css';
import Image from 'next/image';
import ArrowDownIcon from '@/public/icons/arrow_down.svg';

interface ReadingActionsComponentProps {
  layout: Layout | null | undefined;
  reading: Reading | null | undefined;
  isAnimating: boolean;
  isPolling: boolean;
  onNavigate: (stageId: number) => void;
  onRequestInterpretation: () => void;
  onCloseReading: () => void;
}

const ReadingActionsComponent: React.FC<ReadingActionsComponentProps> = ({
  layout,
  reading,
  isAnimating,
  isPolling,
  onNavigate,
  onRequestInterpretation,
  onCloseReading,
}) => {
  const userCoins = useUserStore((state) => state.user?.coins) || 0;
  const currentStageIndex = reading?.readingstages?.length? reading.readingstages.length - 1 : 0;
  const currentStage = layout?.Stages[currentStageIndex];
  const isMember = useUserStore?.getState().user?.roleName === 'Member';

  const getCostForAction = (costType: 'Advance' | 'Skip' | 'Interpret'): StageCost | undefined => {
    return currentStage?.StageCosts?.find(cost => cost.costtype === costType && cost.ismember === isMember);
  };

  const toggleAccordion = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    console.log('Toggling accordion');
    if (!isAnimating && !isPolling) {
      e.preventDefault();
      onRequestInterpretation();
    }
  };

  // Prepare action buttons with cost badges
  let actionButtons: JSX.Element[] = [];

  if (reading && layout && !reading.iscomplete) {
    // Advance action button
    if (currentStageIndex < layout?.Stages?.length - 1) {
      // TODO: give button a "disabled" look if isAnimating or isPolling is true
      // TODO: rename "styles.addTwoCard" (it's not necessarily two cards)
      // TODO: button should become a separate component
      actionButtons.push(
        <div key="navigateNext">
          <div className={`${styles.actionButton} ${styles.addTwoCard}`} onClick={(e) => {
            if (!isAnimating && !isPolling) {
              e.preventDefault();
              onNavigate(currentStageIndex + 1)
            }}}>
            <Image
              src={TwoCards}
              alt={currentStage?.advancetext + ''}
              className={styles.startIcon}
            />
            {currentStage?.advancetext}
            <div className='col-span-1'>
              {getCostForAction('Advance') && (
                <CostBadgeComponent cost={getCostForAction('Advance')?.cost ?? 0} coins={userCoins} />
              )}
            </div>
          </div>
        </div>
      );
    }

    // Skip action button
    if (currentStage?.skiptext) {
      const actionCost = getCostForAction('Skip');
      if (actionCost) {
        actionButtons.push(
          <div key="skipAhead">
            <div className={styles.actionButton} onClick={(e) => {
              if (!isAnimating && !isPolling) {
                e.preventDefault();
                onNavigate(currentStageIndex + currentStage.skipcount + 1)
              }}}>
              <Image
                src={TwoCards}
                alt={currentStage.skiptext}
                className={styles.startIcon}
              />
              {currentStage.skiptext}
              <div className='col-span-1'>
                <CostBadgeComponent cost={actionCost.cost} coins={userCoins} />
              </div>
            </div>
          </div>
        );
      }
    }

    // Interpret action button
    if (!reading?.iscomplete && (currentStage?.interpretationtype === 'Terminus' || currentStage?.interpretationtype === 'Offramp')) {
      actionButtons.push(
        <div>
          <div
            onClick={(e) => toggleAccordion(e)}
            className={`${styles.actionButton} primary-color flex ${styles.getReading}`}
          >
            {currentStage?.interprettext}
            <div className='col-span-1'>
              {getCostForAction('Interpret') && (
                <CostBadgeComponent cost={getCostForAction('Interpret')?.cost ?? 0} coins={ userCoins } />
              )}
            </div>
            <Image
              src={ArrowDownIcon}
              alt={currentStage?.interprettext + ''}
              className={styles.endIcon}
            />
          </div>
        </div>
      );
    }
  }

  return (
    <div className={styles.topRightActions}>
      {actionButtons}
      <div
        onClick={onCloseReading}
        className={`${styles.actionButton} ${styles.getReading}`}
      >
        Close Reading
      </div>
    </div>
  );
};

export default ReadingActionsComponent;
