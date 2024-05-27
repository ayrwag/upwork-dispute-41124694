'use client';
import PlaceholderPage from '../components/PlaceholderPage';
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import AALayout from '../components/AALayout';
import styles from '../components/AALayout.module.css';

const SettingsPage = () => {
    const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);

    useSessionManagement(checkTokenAndLogout);

    return ( 
        <AALayout>
            <div>
                <BreadcrumbComponent location="Settings" />
                <div className={styles.contentContainer}>
                    <div className={styles.content}>
                        <h1>My Settings</h1>
                    </div>
                    <PlaceholderPage />
                </div>
            </div>
        </AALayout>
    );
}

export default SettingsPage;
