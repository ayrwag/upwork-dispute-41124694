import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Logo from '../../../public/layouts/logo-login.svg';
import styles from '../styles/TopStatusBar.module.css';

const LogoComponent = ({ linkDisabled = false }) => {
    const logoImage = (
        <div className={styles.logoLink}>
            <Image
                src={Logo}
                alt="Atmospheric Arcana™ Logo"
                width={135}
                style={{height: 'auto'}}
                priority
            />
            <div className={styles.logoText}>
                Atmospheric Arcana
                <span className={styles.tm}>TM</span>
            </div>
        </div>
    );

    return (
        <div className={styles.logoContainer}>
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
