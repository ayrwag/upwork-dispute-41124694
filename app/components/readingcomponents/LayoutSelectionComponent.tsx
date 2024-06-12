// app/components/readingcomponents/LayoutSelectionComponent.tsx
import React from 'react';
import { Layout } from '../../types';
import Image from 'next/image';
import styles from './layoutselectioncomponent.module.css';
import { FiInfo } from 'react-icons/fi';
import CostBadgeComponent from './CostBadgeComponent';
import { useUserStore } from '../../store/userStore';

interface LayoutSelectionProps {
  layout: Layout;
  isSelected: boolean;
  onSelect: () => void;
}

const LayoutSelectionComponent: React.FC<LayoutSelectionProps> = ({ layout, isSelected, onSelect }) => {
  const user = useUserStore((state) => state.user);

  if (!user) return;

  return (
    <div
      className={`layout ${styles.layout} ${isSelected ? styles.selected : ''}`}
      onClick={onSelect}
      tabIndex={0}
      role="button"
      aria-pressed={isSelected}
    >
      <div className={styles.imageContainer}>
        <Image
          src='/clouds/cloudyback.png'
          alt=''
          fill
          className={styles.responsiveImage}
          z-index={1}
        />
        <Image
          src={`/layouts/${layout.thumbnail}`}
          alt={layout.name}
          priority
          className={styles.responsiveImage}
          width={242}
          height={146}
          z-index={17}
          sizes="(max-width: 600px) 80vw, (max-width: 1200px) 50vw, 20vw"
        />
        {layout.introduction && (
          <span className={styles.infoIcon} title={layout.introduction}>
            <FiInfo size="1.7em" />
          </span>
        )}
      </div>
      <div className={styles.layoutInfo}>
        <h3>{layout.name}</h3>
        {user!.roleName === '2' && layout.membercost > 0 && (
          <CostBadgeComponent key={layout.layoutid + 'cbc' } coins={user!.coins} cost={layout.membercost}/>
        )}
        {user!.roleName !== '2' && layout.usercost > 0 && (
          <CostBadgeComponent key={layout.layoutid + 'cbc' } coins={user!.coins} cost={layout.usercost}/>
        )}
        <p>{layout.description}</p>
      </div>
    </div>
  );
};

export default LayoutSelectionComponent;
