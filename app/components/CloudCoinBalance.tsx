'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import CoinImg from '../../public/icons/cloudcoin.svg';
import { useUserStore } from '../store/userStore';

const CloudCoinBalance = () => {
    const [balance, setBalance] = useState<number>(0); // Initialize balance state with 0
    const user = useUserStore((state) => state.user);
    const coins = user?.coins || 0;

    return (
        <div className='relative'>
            <Image
                src={CoinImg}
                alt='Cloud Coins'
                style={{ width: '2vw', height: '2vw', marginRight: '0.5vw' }}
                title='Your Cloud Coin Balance'
            />
            <span style={{ position: 'absolute', top: '0.4vw', left: '0.3vw', color: '#00008B', textShadow: '0 0 5px darkgray', fontWeight: '700' }}>{coins}</span>
        </div>
    );
};

export default CloudCoinBalance;
