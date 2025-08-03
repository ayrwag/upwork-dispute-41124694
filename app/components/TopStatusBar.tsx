import React from 'react';
import styles from './styles/TopStatusBarNew.module.css';
import { useUserStore } from '../store/userStore';
import { useDeviceType } from '../hooks/useDeviceType';
import CoinBalanceNew from './CoinBalance';
import UserMenuNew from './statusbar/UserMenuComponent';
import LogoComponent from './statusbar/LogoComponent';

const TopStatusBar: React.FC = () => {
  const coins = useUserStore(state => state.coins);
  const user = useUserStore((state) => state.user);
  const deviceType = useDeviceType();
  const firstName = user?.firstName || 0;

  return (
    <div className={styles.statusbar} id='headerarea'>
      <LogoComponent />
      <div className={styles.rightItems}>
        <div className="mr-5 flex flex-col items-end">
          {deviceType != "mobile" && (
            <span className={styles.membershipinfo}>Hello, {firstName}!</span>
          )}
          <CoinBalanceNew coins={coins} />
        </div>
        <UserMenuNew />
      </div>
    </div>
  );
};

export default TopStatusBar;
