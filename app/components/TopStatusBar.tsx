import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Logo from '../../public/layouts/logo-login.svg';
import { UserCircleIcon, ChevronDownIcon, Bars3Icon } from '@heroicons/react/24/solid';
import styles from './AALayout.module.css';

const TopStatusBar = () => {
    return (
        <div className={styles.statusbar}>
            <div className={styles.logo}>
                <Link href="/">
                    <Image
                        src={Logo}
                        alt="Atmospheric Arcana™ Logo"
                        width={135}
                        height={135}
                        priority
                    />
                </Link>
            </div>
            <div className={'sm:px-6 sm:flex sm:flex-row-reverse'}>
                <button><Bars3Icon className='h-9 w-9' /></button>
                <ChevronDownIcon className="h-9 w-9 translate-y-9" />
                <UserCircleIcon className="h-9 w-9 text-green-500 translate-y-9" />
                <span className={styles.membershipinfo + 'ml-auto translate-y-11'}>Hello, John!</span>
                <span className={styles.membershipinfo + 'ml-auto translate-y-11'}>Member since Jan 2022</span>
            </div>
        </div>
    );
};

export default TopStatusBar;
