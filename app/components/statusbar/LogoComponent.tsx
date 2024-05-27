import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Logo from '../../../public/layouts/logo-login.svg';
import styles from '../styles/TopStatusBar.module.css';

const LogoComponent = () => (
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
);

export default LogoComponent;
