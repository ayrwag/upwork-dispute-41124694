// app/components/purchasecomponents/MembershipPaymentForm.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { MembershipType } from '../../types/membershipType';
import NonRecurringMembershipPayPalButtons from './NonRecurringMembershipPayPalButtons';
import styles from './PaymentForm.module.css';
import FeaturedMembership from './FeaturedMembership';

interface PaymentFormProps {
    membershipType: MembershipType;
    bestPrice: number | undefined;
    bestOfferId: number | null;
    handlePaymentSuccess: () => void;
    handleCancelPurchase: (message: string) => void;
    onClose: () => void;
}

const MembershipPaymentForm: React.FC<PaymentFormProps> = ({ 
    membershipType, 
    bestPrice,
    bestOfferId,
    handlePaymentSuccess, 
    handleCancelPurchase,
    onClose
}) => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(false);
    }, []);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    if (isLoading) {
        return <div className={styles.loadingMessage}>Loading...</div>;
    }

    return (
        <div className={styles.paymentFormContainer}>
            <div className={styles.paymentForm}>
                <button 
                    className={styles.closeButton} 
                    onClick={onClose}
                    aria-label="Close"
                >
                    &times;
                </button>
                <FeaturedMembership membershipType={membershipType} bestPrice={bestPrice} />
                <NonRecurringMembershipPayPalButtons 
                    amount={bestPrice}
                    membershipType={membershipType}
                    offerId={bestOfferId}
                    name={membershipType.name}
                    handlePaymentSuccess={handlePaymentSuccess}
                    handleCancelPurchase={handleCancelPurchase}
                />
            </div>
        </div>
    );
};

export default MembershipPaymentForm;
