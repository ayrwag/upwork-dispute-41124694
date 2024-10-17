// components/mobile/HeaderComponent.tsx
import React from 'react';
import styles from './HeaderComponent.module.css';
import FavoriteComponent from '../FavoriteComponent';

interface HeaderComponentProps {
  readingTitle: string;
  readingId?: string;
}

const HeaderComponent: React.FC<HeaderComponentProps> = ({ readingTitle, readingId }) => {
  return (
    <div className={styles.headerContainer}>
      <h2 className={styles.readingTitle}>{readingTitle}</h2>
      {readingId && <FavoriteComponent entityType='reading' entityId={Number(readingId)} />}
    </div>
  );
};

export default HeaderComponent;
