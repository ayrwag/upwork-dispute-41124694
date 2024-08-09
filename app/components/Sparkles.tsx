import Image from 'next/image';
import React from 'react';
import Sparkle from '../../public/icons/sparkle.svg';
import SparkleBig from '../../public/icons/sparklebig.svg';
import SunFlares from '../../public/icons/sunflares.svg';
import styles from './Sparkles.module.css';

const Sparkles: React.FC = () => {
    return (
        <div>
            <Image src={SparkleBig} alt="" className={styles.sparklebig} />
            <Image src={Sparkle} alt="" className={styles.sparkle2} />
            <Image src={Sparkle} alt="" className={styles.sparkle3} />
            <Image src={Sparkle} alt="" className={styles.sparkle4} />
            <Image src={SunFlares} alt="" className={styles.sunFlares} />
        </div>
    );
};

export default Sparkles;
