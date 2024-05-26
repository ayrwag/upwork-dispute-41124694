import React from 'react';
import { UserCircleIcon, ChevronDownIcon } from '@heroicons/react/24/solid';
import styles from '../AALayout.module.css';

const UserMenu = () => (
    <div className='flex items-center'>
        <span className={`${styles.membershipinfo} ml-auto mx-2`}>Hello, John!</span>
        <UserCircleIcon className="h-9 w-9 text-green-500 mx-2" />
        <ChevronDownIcon className="h-9 w-9 mx-2" />
    </div>
);

export default UserMenu;
