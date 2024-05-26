import React from 'react';
import { UserCircleIcon, ChevronDownIcon, Bars3Icon } from '@heroicons/react/24/solid';
import styles from './AALayout.module.css';
import { Button } from '@radix-ui/themes';
import { useUserStore } from '../store/userStore';

const MiniStatusBar = () => {
    const logout = useUserStore((state) => state.logout);

    return (
        <div className={styles.ministatusbar}>
            <div className={styles.rightitems}>
                <button className={styles.menu}><Bars3Icon className='h-9 w-9' /></button>
                <span>Hello, John!</span>
                <UserCircleIcon className="h-9 w-9 text-green-500" />
                <Button
                    variant="ghost"
                    size="3"
                    style={{ color: 'white', cursor: 'pointer' }}
                    className="cursor-pointer"
                    onClick={() => logout()}
                    >
                    Log out
                </Button>
                <ChevronDownIcon className="h-9 w-9 mr-4" />
                <span></span>
            </div>
        </div>
    );
};

export default MiniStatusBar;
