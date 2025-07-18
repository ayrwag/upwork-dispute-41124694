// app/components/readingcomponents/LayoutSelectionComponent.tsx
import React, { useRef, useState } from 'react';
import { Layout } from '../../types';
import Image from 'next/image';
import styles from './layoutselectioncomponent.module.css';
import { FiInfo } from 'react-icons/fi';
import CostBadgeComponent from './CostBadgeComponent';
import { useUserStore } from '../../store/userStore';
import CustomButton from '../CustomButton';
import Tooltip from '../Tooltip';
import FavoriteComponent from '../FavoriteComponent';
import { useDeviceType } from '../../hooks/useDeviceType';

interface LayoutSelectionProps {
  layout: Layout;
  onStartReading: () => void;
  isFavorite: boolean;
}

const LayoutSelectionComponent: React.FC<LayoutSelectionProps> = ({ layout, onStartReading, isFavorite }) => {
  const { user, coins } = useUserStore(state => ({ user: state.user, coins: state.coins }));
  const cost = Number(user?.roleId || 0) === 2 ? layout.membercost : layout.usercost;
  const deviceType = useDeviceType();
  const cardRef = useRef<HTMLDivElement>(null);
  const [tooltipPos, setTooltipPos] = useState<{ left: number; top: number; width: number } | null>(null);
  const [showTooltip, setShowTooltip] = useState(false);

  const handleInfoHover = () => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setTooltipPos({ left: rect.left, top: rect.top, width: rect.width });
      setShowTooltip(true);
    }
  };
  const handleInfoLeave = () => {
    setShowTooltip(false);
  };

  return (
    <div 
      className={styles.layout}
      tabIndex={0} 
      role="button"
      ref={cardRef}
    >
      <div className={styles.imageContainer}>
        <Image
          src='/clouds/cloudyback.png'
          alt=''
          priority
          fill
          className={styles.responsiveImage}
          z-index={1}
        />
        <div className={styles.imageOverlay}>
          <Image
            src={`/layouts/${layout.thumbnail}`}
            alt={layout.name}
            priority
            className={styles.responsiveImage}
            width={242}
            height={146}
            z-index={2}
            sizes="(max-width: 600px) 80vw, (max-width: 1200px) 50vw, 20vw"
          />
        </div>
        {layout.introduction && (
          <div
            className={styles.infoIcon}
            onMouseEnter={handleInfoHover}
            onMouseLeave={handleInfoLeave}
            onFocus={handleInfoHover}
            onBlur={handleInfoLeave}
            tabIndex={0}
          >
            <Tooltip
              text={layout.tooltip}
              visible={showTooltip}
              position={tooltipPos}
              onClose={handleInfoLeave}
            >
              <FiInfo size="1.7em" />
            </Tooltip>
          </div>
        )}
        <div className={styles.favoriteContainer}>
          <div className={styles.favorite}>
            <FavoriteComponent entityType="layout" entityId={layout.layoutid} isFavoriteOverride={isFavorite} />
          </div>
        </div>
      </div>
      <div className={styles.layoutInfo}>
        <h3 className={styles.layoutTitle}>{layout.name}</h3>
        <p className={styles.layoutDescription}>{layout.description}</p>
        {cost > 0 && (
          <div className={styles.costBadge}>
            <CostBadgeComponent coins={coins} cost={cost} />
          </div>
        )}
        <CustomButton
          onClick={onStartReading}
          type='action'
          loadingMessage='Creating your reading...'
          overrideStyles={{ 
            marginTop: 'auto', 
            ...(deviceType === 'mobile' && { width: '94%', marginLeft: '0.4rem' }) 
          }}
        >
          Start Reading
        </CustomButton>
      </div>
    </div>
  );
};

export default LayoutSelectionComponent;
