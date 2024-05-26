import React from 'react';
import LogoComponent from './statusbar/LogoComponent';
import UserMenu from './statusbar/UserMenuComponent';
import styles from './styles/TopStatusBar.module.css';

const TopStatusBar = () => (
    <div className={styles.statusbar}>
        <LogoComponent />
        <div className="flex items-center ml-auto">
            <UserMenu />
        </div>
    </div>
);

export default TopStatusBar;
