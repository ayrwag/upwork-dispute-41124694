import React from 'react';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();
    const startYear = 2024;
    const yearRange = currentYear > startYear ? `${startYear} - ${currentYear}` : currentYear;

    return (
        <footer className={styles.sitefooter}>
            <p>&copy; {yearRange} ZeminiBlue Technologies, LLC. All rights reserved.</p>
        </footer>
    );
};

export default Footer;