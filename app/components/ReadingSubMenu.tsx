import { DropdownMenu, Button, IconButton } from '@radix-ui/themes';
// import TwoCards from '../../public/icons/cards.svg';
import TwoCards from '../../public/icons/card-icon.svg';

import Image from 'next/image';
import styles from './ReadingLayout.module.css';

const ReadingSubMenu = () => {
  return (
    <div className={`flex justify-center ${styles.submenu}`}>
      <div className="flex justify-between w-full mx-20">
        <div>breadcramps</div>
        <div>
          <Button className={`${styles.actionButton} mr-10`} size="3">
            <Image
              src={TwoCards}
              alt="two cards"
              className={styles.startIcon}
            />
            Add Two Cards
          </Button>
          <Button
            className={`${styles.actionButton} bg-white primary-color`}
            size="3"
            variant="outline"
          >
            End Reading and Interpret
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ReadingSubMenu;
