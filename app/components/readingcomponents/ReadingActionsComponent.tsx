// ReadingActionsComponent.tsx
import React from 'react';
import { Layout, Stage, StageCost } from '../../types/layout';
import { useUserStore } from '../../store/userStore';
import { Reading } from '../../types';
import CostBadgeComponent from './CostBadgeComponent';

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

  // Prepare action buttons with cost badges
  let actionButtons: JSX.Element[] = [];

  if (reading && layout && !reading.iscomplete) {
    // Advance action button
    if (currentStageIndex < layout?.Stages?.length - 1) {
      actionButtons.push(
        <div key="navigateNext" className="grid grid-cols-2 gap-1 items-center">
          <button className="btn btn-primary col-span-1 min-w-[200px]" onClick={(e) => {
            e.preventDefault();
            onNavigate(currentStageIndex + 1)}} disabled={isAnimating || isPolling}>
            {currentStage?.advancetext}
          </button>
          <div className='col-span-1'>
            {getCostForAction('Advance') && (
              <CostBadgeComponent cost={getCostForAction('Advance')?.cost ?? 0} coins={userCoins} />
            )}
          </div>
        </div>
      );
    }

    // Skip action button
    if (currentStage?.skiptext) {
      const actionCost = getCostForAction('Skip');
      if (actionCost) {
        actionButtons.push(
          <div key="skipAhead" className="grid grid-cols-2 gap-1 items-center">
            <button className="btn btn-primary col-span-1 min-w-[200px]" onClick={(e) => {
              e.preventDefault();
              onNavigate(currentStageIndex + currentStage.skipcount + 1);
              }} disabled={isAnimating || isPolling}>
              {currentStage.skiptext}
            </button>
            <div className='col-span-1'>
              {getCostForAction('Skip') && (
                <CostBadgeComponent cost={actionCost.cost} coins={ userCoins } />
              )}
            </div>
          </div>
        );
      }
    }

    // Interpret action button
    if (!reading?.iscomplete && (currentStage?.interpretationtype === 'Terminus' || currentStage?.interpretationtype === 'Offramp')) {
      actionButtons.push(
        <div key="interpretation" className="grid grid-cols-2 gap-1 items-center">
          <button className="btn btn-primary col-span-1 min-w-[200px]" 
            onClick={(e) => {
              e.preventDefault();
              onRequestInterpretation();
            }} 
            disabled={isAnimating || isPolling}>
            {currentStage?.interprettext}
          </button>
          <div className='col-span-1'>
            {getCostForAction('Interpret') && (
              <CostBadgeComponent cost={getCostForAction('Interpret')?.cost ?? 0} coins={ userCoins } />
            )}
          </div>
        </div>
      );
    }
  }

  return (
    <div className="absolute top-0 left-0 flex flex-col space-y-2 p-4">
      {actionButtons}
      <div className='grid grid-cols-2 gap-1 items-center'>
        <button onClick={onCloseReading} className="btn btn-secondary action-button min-w-[200px]">
          Close Reading
        </button>
      </div>
    </div>
  );
};

export default ReadingActionsComponent;
