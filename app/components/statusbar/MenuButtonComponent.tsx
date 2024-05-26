import React from 'react';
import { Bars3Icon } from '@heroicons/react/24/solid';
import styles from '../styles/TopStatusBar.module.css';

const MenuButton = () => (
    <div className={styles.menuButton}>
        <button><Bars3Icon className="h-9 w-9" /></button>
    </div>
);

export default MenuButton;
