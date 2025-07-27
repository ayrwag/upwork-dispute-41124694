import React from 'react';
import LogoComponent from './statusbar/LogoComponentNew';
import UserMenu from './statusbar/UserMenuComponent';
import styles from './styles/TopStatusBarNew.module.css';
import CloudCoinBalance from './CloudCoinBalance';
import { useUserStore } from '../store/userStore';

const TopStatusBarNew: React.FC = () => {
  const coins = useUserStore(state => state.coins);

  return (
    <div className={styles.statusbar + " max-w-4xl bg-[#375A99]"} id='headerarea'>
      <LogoComponent />
      <div className={styles.rightItems}>
        <CloudCoinBalance coins={coins} />
        <UserMenu />
      </div>
    </div>
  );
};

export default TopStatusBarNew;
