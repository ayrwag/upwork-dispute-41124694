import React from 'react';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';
import styles from './VisitorStatusBar.module.css';

const VisitorStatusBar: React.FC = () => {
    return (
        <>
            <div className={styles.statusbar}>
                <LogoComponent />
            </div>
            <div className={styles.fixedElement}>
                <LoginOrSignup />
            </div>
        </>
    );
};

export default VisitorStatusBar;
