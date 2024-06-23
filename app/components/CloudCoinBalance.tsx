'use client';
import React from 'react';
import styles from './styles/TopStatusBar.module.css';
import Image from 'next/image';
import CoinImg from '../../public/icons/cloudcoin.svg';
import Link from 'next/link';

interface CloudCoinBalanceProps {
    coins: number;
}

const CloudCoinBalance: React.FC<CloudCoinBalanceProps> = ({ coins }) => {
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
