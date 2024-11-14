// app/components/DesktopReadingHistory.tsx
import React from 'react';
import { ReadingHistory } from '../types';
import { PlayIcon } from '@heroicons/react/24/solid';
import FavoriteComponent from './FavoriteComponent';
import CustomButton from './CustomButton';
import styles from './DesktopReadingHistory.module.css';
import formatDate from '../utils/dateUtils';
import { useRouter } from 'next/navigation';
import { useUserStore } from '../store/userStore';

interface DesktopReadingHistoryProps {
  history: ReadingHistory[];
  favorites: { [key: number]: boolean };
}

const DesktopReadingHistory: React.FC<DesktopReadingHistoryProps> = ({ history, favorites }) => {
  const router = useRouter();
  const user = useUserStore((state) => state.user);

  const handleNavigationClick = (event: React.MouseEvent, readingId: string, url: string) => {
    event.stopPropagation();
    router.push(url.replace('{readingId}', readingId));
  };

  const getActionButton = (layoutId: string, isComplete: boolean, timestamp: string, readingId: string) => {
    const age = Math.floor((new Date().getTime() - new Date(timestamp).getTime()) / (1000 * 60 * 60 * 24));
    const ageLimit = user?.roleName === 'Member' ? 30 : 7;
    if (age > ageLimit) {
      return null;
    }

    const isDailyOutlook = layoutId === process.env.NEXT_PUBLIC_DAILY_OUTLOOK_LAYOUT_ID;
    let buttonUrl = '';
    if (isDailyOutlook) {
      buttonUrl = age === 0 ? `/do/reading` : `/market/${readingId}`;
    } else {
      buttonUrl = `/market/${readingId}`;
    }

    const buttonText = isComplete ? 'View' : 'Resume';

    return (
      <CustomButton
        type='action'
        onClick={(event) => handleNavigationClick(event, readingId, buttonUrl)}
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
              onClick={(event) => handleNavigationClick(event, item.readingid, `/reading/{readingId}`)}>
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
                  {item.keywords ? item.keywords : item.iscomplete ? 'No keywords' : 'Paused (No keywords yet)'}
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
