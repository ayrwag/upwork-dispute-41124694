// app/components/purchasecomponents/MembershipList.tsx
'use client';
import React, { useState, useEffect } from 'react';
import MembershipCard from './MembershipCard';
import MembershipComparison from './MembershipComparison';
import { MembershipType } from '../../types/';
import styles from './Membership.module.css';
import MembershipPaymentForm from './MembershipPaymentForm';
import { useUserStore } from '../../store/userStore';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import axios, { AxiosRequestConfig } from 'axios';
import { Offer } from '../../types/offer';
import { createAuthHeaders } from '@/lib/utils';

const MembershipList: React.FC<{ membershipTypes: MembershipType[] }> = ({ membershipTypes }) => {
  const [selectedMembership, setSelectedMembership] = useState<MembershipType | null>(null);
  const [selectedOfferId, setSelectedOfferId] = useState<number | null>(null);
  const [bestPrice, setBestPrice] = useState<number>();
  const [purchasedMembership, setPurchasedMembership] = useState<MembershipType | null>(null);
  const [isPurchased, setIsPurchased] = useState<boolean>(false);
  const [comparison, setComparison] = useState<string[]>([]);
  const [error, setError] = useState<string>('');
  const [offers, setOffers] = useState<Offer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { fetchCoins, fetchMembership } = useUserStore();
  const user = useUserStore((state) => state.user);
  const token = useAuthConfig();
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
  const currentMembership = useUserStore((state) => state.currentMembership);

  useEffect(() => {
    const fetchOffers = async(headers: AxiosRequestConfig) => {
      if (!user) return;
      try {
        const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/offers/user/${user.userId}/type/membership`;
        const offers = await axios.get(url, headers);
        if (offers.data) {
          setOffers(offers.data);
        }
      } catch (error) {
        console.error('Error fetching offers:', error);
      }
    }
    if (isLoading && token && token !== 'invalid token') {
      const headers = createAuthHeaders(token);
      fetchOffers(headers);
      setIsLoading(false);
    }
  }, [isLoading, token, user]);

  const handleSelect = (membershipType: MembershipType, bestOfferId: number | null, price: number) => {
    if (user) {
      setSelectedOfferId(bestOfferId);
      setSelectedMembership(membershipType);
      setBestPrice(price);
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

  const selectedOptions = comparison.map((name) => {
    const membershipType = membershipTypes.find((mt) => mt.name === name);
    return membershipType
      ? {
          title: membershipType.name,
          features: membershipType.features.map((f) => f.description),
        }
      : null;
  }).filter((option): option is { title: string; features: string[] } => option !== null);

  const allFeatures = Array.from(new Set(selectedOptions.flatMap((option) => option.features)));

  const isSelectable = user ? (currentMembership?.nextmembershipid ? false : true) : false;

  return (
    <div className={styles.membershipListContainer}>
      {error && (
        <div className={styles.error}>
          <h2>An error occurred</h2>
          <p>{error}</p>
        </div>
      )}
      {!isPurchased && (
        <div className={styles.membershipList}>
          {membershipTypes.map((membershipType, index) => {
            const isComparing = comparison.includes(membershipType.name);
            return (
              <MembershipCard
                key={index}
                membershipType={membershipType}
                highlights={membershipType.features.slice(0, 3).map((f) => f.description)} // Show first 3 features as highlights
                details={membershipType.features.slice(3).map((f) => f.description)} // Rest as details
                offers={offers}
                onSelect={(membershipType, bestOfferId, bestPrice) => handleSelect(membershipType, bestOfferId, bestPrice)}
                onCompare={handleCompare}
                isComparing={isComparing}
                isDisabled={comparison.length === 2}
                isSelectable={isSelectable}
              />
            );
          })}
        </div>
      )}
      {selectedMembership && (
        <MembershipPaymentForm
          membershipType={selectedMembership}
          bestPrice={bestPrice}
          bestOfferId={selectedOfferId}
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
    </div>
  );
};

export default MembershipList;
