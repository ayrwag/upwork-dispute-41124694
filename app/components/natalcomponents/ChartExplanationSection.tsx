// app/components/natalcomponents/ChartExplanationSection.tsx
import React from 'react';
import styles from '../../natalchart/Page.module.css';
import BirthDataDisplay from './BirthDataDisplay';
import { NatalChartData } from './NatalChart';
import { BirthLocationData } from '@/app/hooks/useBirthData';
import InterpretationDisplay from './InterpretationDisplay';
import ChartReadingGuide from './ChartReadingGuide';
import CoreSignsExplanation from './CoreSignsExplanation';
import PlanetaryExplanation from './PlanetaryExplanation';
import AspectsExplanation from './AspectsExplanation';

interface ChartExplanationSectionProps {
  user: any;
  showBirthData: boolean;
  toggleBirthData: () => void;
  birthData: BirthLocationData | null;
  isLoading: boolean;
  isPolling: boolean;
  pollFailed: boolean;
  chartData: NatalChartData;
}

const ChartExplanationSection: React.FC<ChartExplanationSectionProps> = ({
  user,
  showBirthData,
  toggleBirthData,
  birthData,
  isLoading,
  isPolling,
  pollFailed,
  chartData,
}) => {
  return (
    <div className={styles.chartExplanationSection}>
      <div className={styles.explanationHeader}>
        <h2>Your Natal Chart Explained</h2>
        {user && (
          <button
            className={styles.birthDataToggle}
            onClick={toggleBirthData}
          >
            {showBirthData ? 'Hide Birth Data' : 'Show Birth Data'}
          </button>
        )}
      </div>

      {showBirthData && (
        <BirthDataDisplay
          birthData={birthData}
          isLoading={isLoading}
        />
      )}

      {/* Interpretation from API */}
      <InterpretationDisplay 
        interpretation={chartData.interpretation}
        isPolling={isPolling}
        pollFailed={pollFailed}
      />

      {/* How to Read Your Chart section */}
      <ChartReadingGuide isPolling={isPolling} />

      {/* Core Signs Explanation */}
      <CoreSignsExplanation 
        sunsign={chartData.sunsign}
        moonsign={chartData.moonsign}
        ascendantsign={chartData.ascendantsign}
      />

      {/* Planetary Placements section */}
      <PlanetaryExplanation planets={chartData.planets} />

      {/* Aspects Explanation */}
      <AspectsExplanation />
    </div>
  );
};

export default ChartExplanationSection;
