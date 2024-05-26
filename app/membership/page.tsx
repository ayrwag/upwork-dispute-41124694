'use client';
import PlaceholderPage from '../components/PlaceholderPage';
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';

const MembershipPage = () => {
    const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);

    useSessionManagement(checkTokenAndLogout);

    return ( 
        <div>
            <PlaceholderPage />; 
        </div>
    );
}

export default MembershipPage;
