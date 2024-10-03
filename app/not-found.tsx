// app/not-found.tsx
import React from 'react';
import styles from './not-found.module.css';

const NotFoundPage: React.FC = () => {
    return (
        <div className={styles.container}>
            <div className={styles.cloud}>404</div>
            <h1 className={styles.title}>It seems the winds of fate have led you astray.</h1>
            <p className={styles.description}>But don’t worry, every detour has its own magic.</p>
            <div className={styles.buttons}>
                <a href="/" className={styles.button}>Let&apos;s start fresh</a>
                <a href="/do" className={styles.button}>See today&apos;s wisdom</a>
                <a href="/help" className={styles.button}>Consult our FAQ &amp; Help</a>
            </div>
            <div className={styles.easterEgg}>Every journey is a new opportunity.</div>
            <div className={styles.background}></div>
            <div className={styles.rain}></div>
        </div>
    );
};

export default NotFoundPage;
