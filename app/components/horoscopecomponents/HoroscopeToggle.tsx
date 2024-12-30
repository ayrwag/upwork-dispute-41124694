// components/horoscopecomponents/HoroscopeToggle.tsx
// Not currently in use. This will be used when we switch from checkbox to toggle for personalized horoscopes.
import React from 'react';
import * as Switch from '@radix-ui/react-switch';
import * as Tooltip from '@radix-ui/react-tooltip';
import { Info } from 'lucide-react';
import styles from './HoroscopeToggle.module.css';

interface HoroscopeToggleProps {
  isPersonalized: boolean;
  onToggle: (value: boolean) => void;
  hasPersonalizedContent: boolean;
  timeframe: string;
}

const HoroscopeToggle: React.FC<HoroscopeToggleProps> = ({ 
  isPersonalized, 
  onToggle, 
  hasPersonalizedContent,
  timeframe
}) => {
  return (
    <div className={styles.toggleContainer}>
      <Switch.Root
        checked={isPersonalized}
        onCheckedChange={onToggle}
        className={styles.switchRoot}
      >
        <Switch.Thumb className={styles.switchThumb} />
      </Switch.Root>

      <span className={styles.label}>
        Personalized
      </span>

      <Tooltip.Provider delayDuration={300}>
        <Tooltip.Root>
          <Tooltip.Trigger asChild>
            <button className={styles.infoButton}>
              <Info className={styles.infoIcon} />
            </button>
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content className={styles.tooltipContent} sideOffset={5}>
              {hasPersonalizedContent 
                ? `View your personalized ${timeframe} horoscope`
                : `Request a personalized ${timeframe} horoscope`}
              <Tooltip.Arrow className={styles.tooltipArrow} />
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>
      </Tooltip.Provider>
    </div>
  );
};

export default HoroscopeToggle;
