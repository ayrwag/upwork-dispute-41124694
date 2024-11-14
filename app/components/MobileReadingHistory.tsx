// app/components/MobileReadingHistory.tsx
import React from 'react';
import { ReadingHistory } from '../types';
import { PlayIcon, ShareIcon } from '@heroicons/react/24/solid';
import ViewIcon from '../../public/icons/view-reading.svg';
import styles from './MobileReadingHistory.module.css';
import formatDate from '../utils/dateUtils';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useUserStore } from '../store/userStore';

interface MobileReadingHistoryProps {
  history: ReadingHistory[];
  favorites: { [key: number]: boolean };
}

const MobileReadingHistory: React.FC<MobileReadingHistoryProps> = ({ history, favorites }) => {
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
      buttonUrl = age === 0 ? `/do/m/reading` : `/market/m/${readingId}`;
    } else {
      buttonUrl = `/market/m/${readingId}`;
    }

    return (
      <button
        className={styles.viewButton}
        onClick={(event) => handleNavigationClick(event, readingId, buttonUrl)}
      >
        <PlayIcon className={styles.icon} />
      </button>
    );
  };

  return (
    <div className={styles.readingCardContainer}>
      {history.map((item) => {
        const readingIdNumber = Number(item.readingid);
        const isFavorite = favorites[readingIdNumber] === true;
        return (
          <div
            key={item.readingid}
            className={styles.readingCard}
            onClick={(event) => handleNavigationClick(event, item.readingid, `/reading/{readingId}`)}
          >
            <div className={styles.cardHeaderCompact}>
              <div className={styles.cardTitleCompact}>{item.layoutname}</div>
              <div className={styles.cardActionsCompact}>
                <button
                  className={styles.shareButton}
                  onClick={(event) => handleNavigationClick(event, item.readingid, `/reading/{readingId}`)}
                >
                  {item.iscomplete && item.createdat && (new Date().getTime() - new Date(item.createdat).getTime()) / (1000 * 60 * 60 * 24) <= 7 ? (
                    <ShareIcon className={styles.icon} />
                  ) : (
                    <Image src={ViewIcon} alt="View" width={18} height={18} />
                  )}
                </button>
                {getActionButton(item.layoutid, item.iscomplete, item.timestamputc, item.readingid)}
              </div>
            </div>
            <div className={styles.cardDateCompact}>
              {formatDate(item.timestamputc)}
            </div>
            <div className={styles.cardDetailsCompact}>
              {item.keywords ? item.keywords : item.iscomplete ? 'No keywords' : 'Paused (No keywords yet)'}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MobileReadingHistory;
