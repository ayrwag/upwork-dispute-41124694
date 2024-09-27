import React from 'react';
import styles from './VisitorHoroscope.module.css';
import CreateAccountButton from '../CreateAccountButton';

const VisitorHoroscope: React.FC = () => {
    return (
        <div className={styles.container}>
            <h1 className={styles.heading}>Welcome to Your Horoscope</h1>
            <p className={styles.intro}>
                Horoscopes offer a window into the universe&apos;s alignment with your astrological sign. By understanding the positions of the Sun, Moon, and 
                planets at specific times, such as your birth, you can gain insight into your personality, relationships, and life events. Atmospheric Arcana 
                blends astrology with the natural world to offer unique interpretations based on planetary alignments and weather patterns.
            </p>
            <p><CreateAccountButton /></p>

            <h2 className={styles.subheading}>How to Read Your Horoscope</h2>
            <ul className={styles.horoscopeList}>
                <li>Identify your zodiac sign based on your birth date.</li>
                <li>Read the predictions and reflect on how they align with your current circumstances.</li>
                <li>Consider how planetary shifts might impact key areas like love, career, or health.</li>
                <li>Take note of weather metaphors—these offer deeper context by connecting astrological insights with natural elements.</li>
            </ul>

            <h2 className={styles.subheading}>Unlock Your Free Horoscope</h2>
            <p className={styles.expect}>
                Sign up for a free account to receive daily horoscopes personalized for your sun sign. As a member, you&apos;ll get access to detailed 
                horoscopes, helping you navigate life with more clarity and insight.
            </p>

            <p className={styles.reminder}>
                Remember, horoscopes are tools for reflection and exploration. They can provide guidance, but ultimately, your choices shape your path. 
                Take what resonates and leave the rest.
            </p>
        </div>
    );
};

export default VisitorHoroscope;
