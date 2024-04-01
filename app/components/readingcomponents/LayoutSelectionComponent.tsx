import React from 'react';
import { Layout } from '../../types';
import Image from 'next/image';
import styles from './layoutselectioncomponent.module.css';
import { FiInfo } from 'react-icons/fi'; // Assuming you are using react-icons

interface LayoutSelectionProps {
  layout: Layout;
  isSelected: boolean;
  onSelect: () => void;
}

const LayoutSelectionComponent: React.FC<LayoutSelectionProps> = ({ layout, isSelected, onSelect }) => {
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
          src={`/layouts/${layout.thumbnail}`}
          alt={layout.name}
          priority
          className={styles.responsiveImage}
          width={242}
          height={146}
        />
        {layout.introduction && (
          <span className={styles.infoIcon} title={layout.introduction}>
            <FiInfo size="1.7em" />
          </span>
        )}
      </div>
      <div className={styles.layoutInfo}>
        <h3>{layout.name}</h3>
        <p>{layout.description}</p>
      </div>
    </div>
  );
};

export default LayoutSelectionComponent;
