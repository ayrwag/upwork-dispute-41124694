// app/components/readingcomponents/DailyOutlookActionButton.tsx
import React from 'react';
import CustomButton from '../CustomButton';

interface DailyOutlookActionButtonProps {
    readingState: 'not_started' | 'in_progress' | 'complete';
    handleSubmit: (e: React.MouseEvent) => Promise<void>;
    showCostBadge?: boolean;
    cost?: number;
    userCoins?: number;
}

const DailyOutlookActionButton: React.FC<DailyOutlookActionButtonProps> = ({ readingState, handleSubmit, showCostBadge = false, cost = 0, userCoins = 0 }) => {
  const getButtonText = () => {
    switch (readingState) {
      case 'not_started':
        return "Let's Go!";
      case 'in_progress':
        return "Resume today's Daily Outlook";
      case 'complete':
        return "Review today's completed Daily Outlook";
      default:
        return "Let's Go!";
    }
  };

return (
    <CustomButton
        onClick={handleSubmit}
        buttonText={getButtonText()}
        overrideStyles={{ marginBottom: '1vh', width: '100%' }}
        showCostBadge={showCostBadge}
        cost={cost}
        userCoins={userCoins}
    />
);
};

export default DailyOutlookActionButton;
