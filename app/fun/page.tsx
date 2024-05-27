'use client';
import PlaceholderPage from '../components/PlaceholderPage';
import { useUserStore } from '../store/userStore';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import PubLayout from '../components/PubLayout';
import styles from '../components/AALayout.module.css';
import TopStatusBar from '../components/TopStatusBar';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';

const FunPage = () => {
    const user = useUserStore((state) => state.user);

    return ( 
        <PubLayout>
            <BreadcrumbComponent location="Fun" />
            {user ? (
                    <TopStatusBar />
            ) : (
                <>
                    <div className={styles.statusbar}>
                        <LogoComponent />
                    </div>
                    <div
                        className="flex fixed text-white items-center"
                        style={{ right: 35, top: 24, zIndex: 20 }}
                    >
                        <LoginOrSignup />
                    </div>
                </>
            )}
            <div className={styles.contentContainer}>
                <div className={styles.content}>
                    <h1>My Fun</h1>
                </div>
                <PlaceholderPage />
            </div>
        </PubLayout>
    );
}

export default FunPage;
