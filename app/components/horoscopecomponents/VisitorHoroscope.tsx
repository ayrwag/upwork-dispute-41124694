import React from 'react';
import styles from './VisitorHoroscope.module.css';
import CreateAccountButton from '../CreateAccountButton';

const VisitorHoroscope: React.FC = () => {
    return (
        <div className={styles.container}>
            <h1 className={styles.heading}>Welcome to Your Horoscope</h1>
            <p className={styles.intro}>
                Sign up for a free account from Atmospheric Arcana and select your sun sign, and you can get your daily horoscope right here! 
                Horoscopes offer a window into the universe&apos;s alignment with your astrological sign, and provide insight into your 
                personality, relationships, and life events.
            </p>
            <p><CreateAccountButton /></p>

            <p className={styles.reminder}>
                Remember, horoscopes are just tools for reflection and exploration. They can provide guidance, but ultimately, your choices 
                shape your path. Take what resonates and leave the rest.
            </p>
        </div>
    );
};

export default VisitorHoroscope;
