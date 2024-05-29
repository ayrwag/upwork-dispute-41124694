'user client';

import TwoCards from '../../public/icons/two_cards_sm.svg';
import ArrowDownIcon from '@/public/icons/arrow_down.svg';
import ChevronLeftIcon from '@/public/icons/chevron_left.svg';

import Image from 'next/image';
import styles from './ReadingLayout.module.css';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import page from '../analytics/page';

const ReadingSubMenu = (props: any) => {
  const pathname = usePathname();
  console.log('pathname', pathname);
  const pageName = pathname.replace('-', ' ');
  return (
    <div className={`flex justify-center ${styles.submenu}`}>
      <div className={`flex justify-between w-full ${styles.submenuSpacing}`}>
        <div className="flex items-center">
          <Link href="/" className={`${styles.breadcramp} text-primary`}>
            Back to Home
          </Link>
          <Image
            src={ChevronLeftIcon}
            alt="arrow"
            className={`${styles.mxSm}`}
          />
          <div className={`text-primary ${styles.pageName}`}>
            {pageName.slice(1)}
          </div>
        </div>
        <div className="flex">
          <div className={`${styles.actionButton} ${styles.addTwoCard}`}>
            <Image
              src={TwoCards}
              alt="two cards"
              className={styles.startIcon}
            />
            Add Two Cards
          </div>
          <div
            className={`${styles.actionButton} primary-color flex ${styles.getReading}`}
          >
            End Reading and Interpret
            <Image
              src={ArrowDownIcon}
              alt="click this to get reading and interpretations"
              className={styles.endIcon}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadingSubMenu;
