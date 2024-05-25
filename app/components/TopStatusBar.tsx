import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Logo from '../../public/layouts/logo-login.svg';
import { UserCircleIcon, ChevronDownIcon, Bars3Icon } from '@heroicons/react/24/solid';
import styles from './AALayout.module.css';
import { IconButton } from "@radix-ui/themes";
import { useTheme } from "next-themes";
import { SunIcon, MoonIcon } from "@radix-ui/react-icons";

const TopStatusBar = () => {
    const { theme, setTheme } = useTheme();

    return (
        <div className={styles.statusbar}>
            <div className={styles.logoContainer}>
                <Link href="/" passHref>
                    <div className={styles.logoLink}>
                        <Image
                            src={Logo}
                            alt="Atmospheric Arcana™ Logo"
                            width={135}
                            height={135}
                            priority
                        />
                        <div className={styles.logoText}>
                            Atmospheric Arcana™
                        </div>
                    </div>
                </Link>
            </div>
            <div className={'absolute right-0 top-0'}>
                <button><Bars3Icon className='h-9 w-9' /></button>
            </div>
            <div className={'sm:px-6 sm:flex sm:flex-row-reverse'}>
                <ChevronDownIcon className="h-9 w-9" />
                <UserCircleIcon className="h-9 w-9 text-green-500" />
                <div className='text-white-500'>
                    <IconButton variant="outline" onClick={() => setTheme("light")}>
                        <SunIcon />
                    </IconButton>&nbsp;
                    <IconButton variant="outline" onClick={() => setTheme("dark")}>
                        <MoonIcon />
                    </IconButton>
                </div>
                <span className={styles.membershipinfo + 'ml-auto mx-2'}>Hello, John!</span>
            </div>
        </div>
    );
};

export default TopStatusBar;
