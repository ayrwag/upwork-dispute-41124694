'use client';
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import AALayout from '../components/AALayout';
import styles from '../components/AALayout.module.css';
import MembershipList from '../components/purchasecomponents/MembershipList';

const MembershipPage = () => {
    const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);

    useSessionManagement(checkTokenAndLogout);

    return ( 
        <AALayout>
            <div>
                <BreadcrumbComponent location="Membership" />
                <div className={styles.contentContainer}>
                    <div className={styles.content}>
                        <h1>Membership</h1>
                        <MembershipList />
                    </div>
                </div>
            </div>
        </AALayout>
    );
}

export default MembershipPage;
