'use client';
import React from 'react';
import styles from './styles/TopStatusBarNew.module.css';
import Image from 'next/image';
import CoinImg from '../../public/icons/cloudcoin.svg';
import Link from 'next/link';
import { useDeviceType } from '../hooks/useDeviceType';

interface CoinBalanceNewProps {
  coins: number;
  showLink?: boolean;
  className?: string;
}

const CoinBalanceNew: React.FC<CoinBalanceNewProps> = ({
  coins,
  showLink = true,
  className = '',
}) => {
  const deviceType = useDeviceType();

  const coinContent = (
    <div className={`flex items-center justify-end ${className}`}>
      <Image
        src={CoinImg}
        alt='Cloud Coins'
        className={
          deviceType === 'mobile' ? styles.mobileCoinImage : styles.coinimage
        }
        title='Your Cloud Coin Balance'
      />
      <span
        className={`text-sm font-bold ${deviceType === 'mobile' ? styles.mobileCoinText : styles.cointext}`}
      >
        {coins}
      </span>
    </div>
  );

  if (showLink) {
    return (
      <Link href='/transactions' className='flex items-center'>
        {coinContent}
      </Link>
    );
  }

  return coinContent;
};

export default CoinBalanceNew; 