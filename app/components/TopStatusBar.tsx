import React from 'react';
import LogoComponent from './statusbar/LogoComponent';
import UserMenu from './statusbar/UserMenuComponent';
import styles from './styles/TopStatusBar.module.css';
import CloudCoinBalance from './CloudCoinBalance';

const TopStatusBar = () => (
    <div className={styles.statusbar}>
        <LogoComponent />
        <div className="flex items-center ml-auto">
            <CloudCoinBalance />
            <UserMenu />
        </div>
    </div>
);

export default TopStatusBar;
