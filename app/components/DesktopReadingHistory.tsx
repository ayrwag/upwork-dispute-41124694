// app/components/DesktopReadingHistory.tsx
import React from 'react';
import { ReadingHistory } from '../types';
import { PlayIcon } from '@heroicons/react/24/solid';
import FavoriteComponent from './FavoriteComponent';
import CustomButton from './CustomButton';
import styles from './DesktopReadingHistory.module.css';
import formatDate from '../utils/dateUtils';

interface DesktopReadingHistoryProps {
  history: ReadingHistory[];
  favorites: { [key: number]: boolean };
}

const DesktopReadingHistory: React.FC<DesktopReadingHistoryProps> = ({ history, favorites }) => {
  const handleRowClick = (readingId: string) => {
    // Handle row click
  };

  const getActionButton = (layoutId: string, isComplete: boolean, timestamp: string, readingId: string) => {
    const age = Math.floor((new Date().getTime() - new Date(timestamp).getTime()) / (1000 * 60 * 60 * 24));
    if (age > 7) {
      return null;
    }
    const buttonText = isComplete ? 'View' : 'Resume';
    return (
      <CustomButton
        type='action'
        onClick={(event) => event.stopPropagation()} // Placeholder for real handler
        overrideStyles={{ padding: '0.2rem 0.45rem', fontSize: '0.875rem', borderRadius: '0.75rem' }}
      >
        {buttonText}
      </CustomButton>
    );
  };

  return (
    <table className={styles.table}>
      <thead>
        <tr className={styles.headerRow}>
          <th>Spread</th>
          <th>Date</th>
          <th># Cards</th>
          <th>Deck</th>
          <th>Keywords</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {history.map((item, index) => {
          const readingIdNumber = Number(item.readingid);
          const isFavorite = favorites[readingIdNumber] === true;
          return (
            <tr key={item.readingid}
              className={`${styles.tableRow} ${index % 6 < 3 ? styles.rowWhite : styles.rowGray}`}
              onClick={() => handleRowClick(item.readingid)}>
              <td>
                <PlayIcon className={styles.playIcon} /> {item.layoutname}
              </td>
              <td title={formatDate(item.timestamputc)}>
                {formatDate(item.timestamputc)}
              </td>
              <td>{item.cardcount}</td>
              <td>{item.deckname}</td>
              <td>
                <div className={styles.inlineContainer}>
                  {isFavorite && (
                    <div className={styles.adjustDown} onClick={(e) => e.stopPropagation()}>
                      <FavoriteComponent 
                        entityType="reading" 
                        entityId={readingIdNumber} 
                        isFavoriteOverride={isFavorite}
                      />
                    </div>
                  )}
                  {item.keywords}
                </div>
              </td>
              <td>{getActionButton(item.layoutid, item.iscomplete, item.timestamputc, item.readingid)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default DesktopReadingHistory;
