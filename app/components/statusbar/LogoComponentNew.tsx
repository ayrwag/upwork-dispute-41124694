import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Logo from '../../../public/layouts/logo-login.svg';
import styles from '../styles/TopStatusBarNew.module.css';
import { useDeviceType } from '@/app/hooks/useDeviceType';

const LogoComponent = ({ linkDisabled = false }) => {
    const deviceType = useDeviceType();

    const logoImage = (
        <div className={deviceType === 'mobile' ? styles.mobileLogoLink : styles.logoLink}>
            <Image
                src={Logo}
                alt="Atmospheric Arcana™ Logo"
                width={135}
                style={{height: 'auto'}}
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
        <div className={deviceType === 'mobile' ? styles.mobileLogoContainer : styles.logoContainer}>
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
