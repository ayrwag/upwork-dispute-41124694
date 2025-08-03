'use client';
import React from 'react';
import styles from './styles/TopStatusBarNew.module.css';
import Image from 'next/image';
import CoinImg from '../../public/icons/cloudcoin.svg';
import Link from 'next/link';
import { useDeviceType } from '../hooks/useDeviceType';

interface CloudCoinBalanceProps {
    coins: number;
}

const CloudCoinBalance: React.FC<CloudCoinBalanceProps> = ({ coins }) => {
    const deviceType = useDeviceType();

    return (
        <div className='flex items-center mr-2'>
            <Link href='/transactions' className='flex items-center'>
                <Image
                    src={CoinImg}
                    alt='Cloud Coins'
                    className={deviceType === 'mobile' ? styles.mobileCoinImage : styles.coinimage}
                    title='Your Cloud Coin Balance'
                />
                <span
                    className={`text-sm font-bold ${deviceType === 'mobile' ? styles.mobileCoinText : styles.cointext}`}
                >
                    {coins}
                </span>
            </Link>
        </div>
    );
};

export default CloudCoinBalance;
