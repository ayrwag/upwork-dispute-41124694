import React, { useState } from 'react';
import MembershipCard from './MembershipCard';
import MembershipComparison from './MembershipComparison';
import { featureList, membershipTypeList } from './MembershipOptions';
import { MembershipType } from '../../types/membershiptype';
import styles from './Membership.module.css';
import MembershipPaymentForm from './MembershipPaymentForm';
import { useUserStore } from '../../store/userStore';
import { useAuthConfig } from '../../hooks/useAuthConfig';

const getFeatures = (featureIds: string): string[] => {
  return featureIds.split(',').map(id => {
    const feature = featureList.find(f => f.ID.toString() === id);
    return feature ? feature.Description : '';
  });
};

const MembershipList: React.FC = () => {
  const [selectedMembership, setSelectedMembership] = useState<MembershipType | null>(null);
  const [purchasedMembership, setPurchasedMembership] = useState<MembershipType | null>(null);
  const [isPurchased, setIsPurchased] = useState<boolean>(false);
  const [comparison, setComparison] = useState<string[]>([]);
  const [error, setError] = useState<string>('');
  const { fetchCoins, fetchMembership } = useUserStore();
  const user = useUserStore((state) => state.user);
  const token = useAuthConfig();
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);

  const handleSelect = (membershipType: MembershipType) => {
    if (user) {
      setSelectedMembership(membershipType);
    }
  };

  const handleCompare = (name: string) => {
    setComparison(prevComparison => {
      if (prevComparison.includes(name)) {
        return prevComparison.filter(item => item !== name);
      } else if (prevComparison.length < 2) {
        return [...prevComparison, name];
      } else {
        return prevComparison;
      }
    });
  };

  const handlePaymentSuccess = () => {
    fetchCoins();
    fetchMembership();
    setPurchasedMembership(selectedMembership);
    setSelectedMembership(null);
    setIsPurchased(true);
  };

  const handleCancelPayment = (message: string) => {
    checkTokenAndLogout();
    setSelectedMembership(null);
    if (message && message.length > 0) {
      setError(message);
    }
  };

  const buildSelectedOptions = () => {
    return comparison.map(name => {
        // Find the numeric key based on the name
        const key = Object.keys(membershipTypeList).find(k => 
            membershipTypeList[Number(k)].name === name
        );
  
        if (!key) return null; // If no key is found, return null to avoid errors
  
        const membershipType = membershipTypeList[Number(key)];
        return {
            title: membershipType.name,
            features: getFeatures(membershipType.featurekeys)
        };
    }).filter(option => option !== null); // Filter out null values to clean up the output
  };
  const selectedOptions = buildSelectedOptions().filter((option): option is { title: string; features: string[] } => option !== null);
  const allFeatures = Array.from(new Set(selectedOptions.flatMap(option => option.features)));
  
  return (
    <>
      {error && (
        <div className={styles.error}>
          <h2>An error occurred</h2>
          <p>{error}</p>
        </div>
      )}
      {!isPurchased && (
        <div className={styles.membershipList}>
          {Object.keys(membershipTypeList).map((key, index) => {
            const membershipType = membershipTypeList[Number(key)] as MembershipType;
            const isComparing = comparison.includes(membershipType.name);
            return (
              <MembershipCard
                key={index}
                membershipType={membershipType}
                highlights={getFeatures(membershipType.featurekeys).slice(0, 3)} // Show first 3 features as highlights
                details={getFeatures(membershipType.featurekeys).slice(3)} // Rest as details
                onSelect={() => handleSelect(membershipType)}
                onCompare={handleCompare}
                isComparing={isComparing}
                isDisabled={comparison.length === 2}
                isSelectable={user !== null}
              />
            );
          })}
        </div>
      )}
      {selectedMembership && (
        <MembershipPaymentForm 
          membershipType={selectedMembership} 
          handlePaymentSuccess={handlePaymentSuccess} 
          handleCancelPurchase={handleCancelPayment}
          onClose={() => setSelectedMembership(null)}
        />
      )}
      {!isPurchased && comparison.length === 2 && (
        <div className={styles.comparisonList}>
          <MembershipComparison 
            comparison={comparison}
            selectedOptions={selectedOptions}
            allFeatures={allFeatures}
          />
        </div>
      )}
      {isPurchased && purchasedMembership && (
        <div className={styles.purchasedMembership}>
          <h2>Congratulations! You have purchased the {purchasedMembership.name}!</h2>
          <p>Enjoy your new features!</p>
        </div>
      )}
    </>
  );
};

export default MembershipList;
