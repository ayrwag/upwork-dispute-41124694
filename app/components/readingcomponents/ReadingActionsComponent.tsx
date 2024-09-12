// ReadingActionsComponent.tsx
import React from 'react';
import { Layout, Stage, StageCost } from '../../types/layout';
import { useUserStore } from '../../store/userStore';
import { Reading } from '../../types';
import TwoCards from '../../../public/icons/two_cards_sm.svg';
import styles from '../ReadingLayout.module.css';
import Image from 'next/image';
import ArrowDownIcon from '@/public/icons/arrow_down.svg';
import CustomButton from '../CustomButton';
import FavoriteComponent from '../FavoriteComponent';

interface ReadingActionsComponentProps {
  layout: Layout | null | undefined;
  reading: Reading | null | undefined;
  isAnimating: boolean;
  isPolling: boolean;
  isFetching: boolean;
  isOld: boolean;
  onNavigate: (stageId: number) => void;
  onRequestInterpretation: () => void;
  onCloseReading: () => void;
}

const ReadingActionsComponent: React.FC<ReadingActionsComponentProps> = ({
  layout,
  reading,
  isAnimating,
  isPolling,
  isFetching,
  isOld,
  onNavigate,
  onRequestInterpretation,
  onCloseReading,
}) => {
  const coins = useUserStore(state => state.coins);
  const currentStageIndex = reading?.readingstages?.length ? reading.readingstages.length - 1 : 0;
  const currentStage = layout?.Stages[currentStageIndex];
  const isMember = useUserStore?.getState().user?.roleName === 'Member';

  const getCostForAction = (costType: 'Advance' | 'Skip' | 'Interpret'): StageCost | undefined => {
    return currentStage?.StageCosts?.find(cost => cost.costtype === costType && cost.ismember === isMember);
  };

  const handleButtonClick = (action: () => void) => {
    return (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      if (!isAnimating && !isPolling && !isFetching) {
        e.preventDefault();
        action();
      }
    };
  };

  const toggleAccordion = handleButtonClick(onRequestInterpretation);

  // Prepare action buttons with cost badges
  let actionButtons: JSX.Element[] = [];

  if (reading && layout && !reading.iscomplete) {
    // Advance action button
    if (currentStageIndex < layout?.Stages?.length - 1) {
      actionButtons.push(
        <CustomButton
          type='step'
          key="navigateNext"
          onClick={handleButtonClick(() => onNavigate(currentStageIndex + 1))}
          iconSrc={TwoCards}
          iconAlt={currentStage?.advancetext + ''}
          buttonText={currentStage?.advancetext}
          showCostBadge={Boolean(getCostForAction('Advance'))}
          cost={getCostForAction('Advance')?.cost ?? 0}
          userCoins={coins}
          loadingMessage='Loading next card(s)'
        />
      );
    }

    // Skip action button
    if (currentStage?.skiptext) {
      const actionCost = getCostForAction('Skip');
      if (actionCost) {
        actionButtons.push(
          <CustomButton
            type='step'
            key="skipAhead"
            onClick={handleButtonClick(() => onNavigate(currentStageIndex + currentStage.skipcount + 1))}
            iconSrc={TwoCards}
            iconAlt={currentStage.skiptext}
            buttonText={currentStage.skiptext}
            showCostBadge={true}
            cost={actionCost.cost}
            userCoins={coins}
            loadingMessage='Loading...'
          />
        );
      }
    }

    // Interpret action button
    if (!reading?.iscomplete && (currentStage?.interpretationtype === 'Terminus' || currentStage?.interpretationtype === 'Offramp')) {
      actionButtons.push(
        <CustomButton
          type='action'
          key="interpret"
          onClick={toggleAccordion}
          buttonText={currentStage?.interprettext ?? ''}
          showCostBadge={Boolean(getCostForAction('Interpret'))}
          cost={getCostForAction('Interpret')?.cost ?? 0}
          userCoins={coins}
          overrideStyles={{ width: '13vw', height: '5.4vh' }}
          loadingMessage='Requesting interpretation...'
        >
          <Image
            src={ArrowDownIcon}
            alt={currentStage?.interprettext + ''}
            className={styles.endIcon}
          />
        </CustomButton>
      );
    }
  }

  return (
    <div className={styles.topRightActions}>
      <div className={styles.inlineContainer}>
        <FavoriteComponent entityType='reading' entityId={Number(reading!.readingid)} />
      </div>
      {isFetching && (
        <div className={styles.loaderContainer}>
          <div className={styles.loader}></div>
          <div className={styles.loaderText}>Fetching cards...</div>
        </div>
      )}
      {isPolling && (
        <div className={styles.loaderContainer}>
          <div className={styles.loader}></div>
          <div className={styles.loaderText}>Interpreting...</div>
        </div>
      )}
      {isOld ? (
        <div className={styles.oldReadingMessage}>
          <p>From the Archives!</p>
        </div>
      ) : (
        actionButtons
      )}
      <CustomButton
        type='submit'
        onClick={handleButtonClick(onCloseReading)}
        buttonText="Close Reading"
        overrideStyles={{ height: '5.4vh' }}
        />
    </div>
  );
};

export default ReadingActionsComponent;
