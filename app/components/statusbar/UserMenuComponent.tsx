import React from 'react';
import { UserCircleIcon, ChevronDownIcon } from '@heroicons/react/24/solid';
import styles from '../styles/TopStatusBar.module.css';

const UserMenu = () => (
    <div className={styles.userMenu}>
        <span className={styles.membershipinfo}>Hello, John!</span>
        <UserCircleIcon className="h-9 w-9 text-green-500 mx-2" />
        <ChevronDownIcon className="h-9 w-9 mx-2" />
    </div>
);

export default UserMenu;
