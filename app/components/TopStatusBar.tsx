import React from 'react';
import LogoComponent from './statusbar/LogoComponent';
import UserMenu from './statusbar/UserMenuComponent';
import styles from './styles/TopStatusBar.module.css';
import CloudCoinBalance from './CloudCoinBalance';
import { useUserStore } from '../store/userStore';

const TopStatusBar: React.FC = () => {
    const coins = useUserStore(state => state.coins);

    return (
        <div className={styles.statusbar}>
            <LogoComponent />
            <div className="flex items-center ml-auto">
                <CloudCoinBalance coins={coins} />
                <UserMenu />
            </div>
        </div>
    );
};

export default TopStatusBar;
