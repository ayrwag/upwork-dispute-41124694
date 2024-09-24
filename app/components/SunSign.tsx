import React from 'react';
import styles from './SunSign.module.css';

interface SunSignProps {
    sunSign: string | null;
}

const SunSign: React.FC<SunSignProps> = ({ sunSign }) => {
    console.log('Sun sign is', sunSign);
    const sunSignImages: { [key in Exclude<SunSignProps['sunSign'], null>]: string } = {
        Aries: '♈︎︎',
        Taurus: '♉︎︎',
        Gemini: '♊︎︎',
        Cancer: '♋︎︎',
        Leo: '♌︎︎',
        Virgo: '♍︎︎',
        Libra: '♎︎︎',
        Scorpio: '♏︎︎',
        Sagittarius: '♐︎︎',
        Capricorn: '♑︎︎',
        Aquarius: '♒︎︎',
        Pisces: '♓︎︎',
    };
    console.log(sunSignImages);

    return (
        <div className={styles.textsign}>{sunSign ? `${sunSignImages[sunSign]} ${sunSign}` : ''}</div>
    );
};

export default SunSign;
