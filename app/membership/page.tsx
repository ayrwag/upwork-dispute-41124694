'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import styles from '../components/AALayout.module.css';
import MembershipList from '../components/purchasecomponents/MembershipList';
import PubLayout from '../components/PubLayout';
import TopStatusBar from '../components/TopStatusBar';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';
import CurrentMembership from '../components/CurrentMembership';
import MembershipHistory from '../components/MembershipHistoryComponent';
import { MembershipType } from '../types';
import RedeemDiscountModal from '../components/purchasecomponents/RedeemDiscountModal';
import CustomButton from '../components/CustomButton';
import { useRouter } from 'next/navigation';

const MembershipPage = () => {
  const [membershipTypes, setMembershipTypes] = useState<MembershipType[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
  const user = useUserStore((state) => state.user);
  const currentMembership = useUserStore((state) => state.currentMembership);

  useSessionManagement(checkTokenAndLogout);

  useEffect(() => {
    const fetchMembershipData = async () => {
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/membershiptypes`);
        setMembershipTypes(response.data);
      } catch (error) {
        console.error('Error fetching membership types:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMembershipData();
  }, []);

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
            {user && (
              <CurrentMembership />
            )}
            {user && currentMembership?.nextmembershipid && (
              <MembershipHistory />
            )}
            <p className={styles.mediumwidth}>
              Explore our range of membership tiers, each designed to enhance your tarot journey. Whether you&apos;re new to tarot
              or an experienced practitioner, we have a plan to suit your needs.
            </p>
            <p className={styles.mediumwidth}>
              Each tier offers an increasing array of features, from daily card draws to comprehensive readings and exclusive deck
              access. Compare the plans below to find the one that best aligns with your interests and goals. With Atmospheric Arcana, discover new
              perspectives and insights through the art of tarot.
            </p>
            {user && (
              <div className={styles.bottomSpace}>
                <RedeemDiscountModal />
              </div>
            )}
            {loading ? (
              <p>Loading membership types...</p>
            ) : (
              <MembershipList membershipTypes={membershipTypes} />
            )}
            {user && !currentMembership?.nextmembershipid && (
              <MembershipHistory />
            )}
            <CustomButton 
              onClick={() => router.push('/')}
              buttonText = "Close"
              type = 'close'
            />
          </div>
        </div>
      </div>
    </PubLayout>
  );
}

export default MembershipPage;
