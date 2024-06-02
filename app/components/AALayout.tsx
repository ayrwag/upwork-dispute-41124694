import React, { ReactNode } from 'react';
import Image from 'next/image';
import TopStatusBar from './TopStatusBar';
import styles from './AALayout.module.css';
import Cloud1 from '../../public/landing/clouds/cloud1.png';
import Cloud2 from '../../public/landing/clouds/cloud2.png';
import Cloud3 from '../../public/landing/clouds/cloud3.png';
import Cloud4 from '../../public/landing/clouds/cloud4.png';
import Cloud5 from '../../public/landing/clouds/cloud5.png';

interface AALayoutProps {
  children: ReactNode;
  showStatusBar?: boolean;
}

const AALayout: React.FC<AALayoutProps> = ({ children, showStatusBar = true }) => {
    return (
        <div className={styles.outer}>
            {showStatusBar && <TopStatusBar />}
            <div className={styles.clouds}>
                <Image src={Cloud1} alt="Cloud 1" className={styles.cloud} fill style={{ top: '5%', left: '2%', zIndex: '1' }} />
                <Image src={Cloud2} alt="Cloud 2" className={styles.cloud} fill objectFit="contain" style={{ top: '30%', right: '3%', zIndex: '1' }} />
                <Image src={Cloud3} alt="Cloud 3" className={styles.cloud} fill objectFit="contain" style={{ bottom: '5%', left: '15%', zIndex: '1' }} />
                <Image src={Cloud4} alt="Cloud 4" className={styles.cloud} fill objectFit="contain" style={{ top: '10%', right: '20%', zIndex: '1' }} />
                <Image src={Cloud5} alt="Cloud 5" className={styles.cloud} fill objectFit="contain" style={{ bottom: '1%', right: '2%', zIndex: '1' }} />
            </div>
            <main>{children}</main>
        </div>
    );
};

export default AALayout;
