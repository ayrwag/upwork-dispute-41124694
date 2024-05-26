import React from 'react';
import LogoComponent from './statusbar/LogoComponent';
import ThemeToggle from './statusbar/ThemeToggleComponent';
import UserMenu from './statusbar/UserMenuComponent';
import MenuButton from './statusbar/MenuButtonComponent';
import styles from './AALayout.module.css';

const TopStatusBar = () => {
    return (
        <div className={styles.statusbar}>
            <LogoComponent />
            <div className="flex items-center ml-auto">
                <ThemeToggle />
                <UserMenu />
                <MenuButton />
            </div>
        </div>
    );
};

export default TopStatusBar;
