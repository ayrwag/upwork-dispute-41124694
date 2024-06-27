// app/components/purchasecomponents/MembershipPaymentForm.tsx
import React, { useState, useEffect } from 'react';
import { MembershipType } from '../../types/membershiptype';
import NonRecurringMembershipPayPalButtons from './NonRecurringMembershipPayPalButtons';
import styles from './PaymentForm.module.css';
import FeaturedMembership from './FeaturedMembership';

interface PaymentFormProps {
    membershipType: MembershipType;
    handlePaymentSuccess: () => void;
    handleCancelPurchase: (message: string) => void;
    onClose: () => void;
}

const MembershipPaymentForm: React.FC<PaymentFormProps> = ({ 
    membershipType, 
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
                <FeaturedMembership membership={membershipType} />
                <NonRecurringMembershipPayPalButtons 
                    key={membershipType.discountedprice.toString()}
                    amount={membershipType.discountedprice.toString()}
                    duration={membershipType.duration}
                    name={membershipType.name}
                    handlePaymentSuccess={handlePaymentSuccess}
                    handleCancelPurchase={handleCancelPurchase}
                />
            </div>
        </div>
    );
};

export default MembershipPaymentForm;
