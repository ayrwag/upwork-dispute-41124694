import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Logo from '../../../public/layouts/logo-login.svg';
import styles from '../styles/TopStatusBarNew.module.css';
import { useDeviceType } from '@/app/hooks/useDeviceType';

const LogoComponent = ({ linkDisabled = false }) => {
    const deviceType = useDeviceType();

    const logoImage = (
        <div
            className={`flex items-center ${deviceType === 'mobile' ? '' : 'ml-2'}`}
        >
            <Image
                src={Logo}
                alt="Atmospheric Arcana™ Logo"
                width={135}
                style={{ height: 'auto' }}
                priority
            />
            {deviceType != 'mobile' && (
                <div className={styles.logoText}>
                    Atmospheric Arcana
                    <span className={styles.tm}>TM</span>
                </div>
            )}
        </div>
    );

    return (
        <div
            className={
                deviceType === 'mobile'
                    ? 'absolute left-1'
                    : 'absolute left-1 flex items-center'
            }
        >
            {linkDisabled ? (
                logoImage
            ) : (
                <Link href="/" passHref>
                    {logoImage}
                </Link>
            )}
        </div>
    );
};

export default LogoComponent;
