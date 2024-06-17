'use client';
import React, { useState } from 'react';
import styles from './styles/TopStatusBar.module.css';
import Image from 'next/image';
import CoinImg from '../../public/icons/cloudcoin.svg';
import { useUserStore } from '../store/userStore';
import Link from 'next/link';

const CloudCoinBalance = () => {
    const [balance, setBalance] = useState<number>(0); // Initialize balance state with 0
    const user = useUserStore((state) => state.user);
    const coins = user?.coins || 0;

    return (
        <div className='flex items-center'>
            <Link href='/transactions' className='flex items-center'>
                <Image
                    src={CoinImg}
                    alt='Cloud Coins'
                    className={styles.coinimage}
                    title='Your Cloud Coin Balance'
                />
                <span className={styles.cointext}>
                    {coins}
                </span>
            </Link>
        </div>
    );
};

export default CloudCoinBalance;
