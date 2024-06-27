'use client';
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import styles from '../components/AALayout.module.css';
import MembershipList from '../components/purchasecomponents/MembershipList';
import PubLayout from '../components/PubLayout';
import TopStatusBar from '../components/TopStatusBar';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';

const MembershipPage = () => {
    const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
    const user = useUserStore((state) => state.user);

    useSessionManagement(checkTokenAndLogout);

    return ( 
        <PubLayout>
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
            <BreadcrumbComponent location="Membership" />
            <div>
                <div className={styles.contentContainer}>
                    <div className={styles.content}>
                        <h1>Membership</h1>
                        <h3>Welcome to Atmospheric Arcana Memberships</h3>
                        <p className={styles.narrow}>Explore our range of membership tiers, each designed to enhance your tarot journey. Whether you&apos;re new to tarot 
                            or an experienced practitioner, we have a plan to suit your needs.</p>
                        <p className={styles.narrow}>Each tier offers an increasing array of features, from daily card draws to comprehensive readings and exclusive deck 
                            access. Compare the plans below to find the one that best aligns with your interests and goals. With Atmospheric Arcana, discover new 
                            perspectives and insights through the art of tarot.</p>
                        <MembershipList />
                    </div>
                </div>
            </div>
        </PubLayout>
    );
}

export default MembershipPage;
