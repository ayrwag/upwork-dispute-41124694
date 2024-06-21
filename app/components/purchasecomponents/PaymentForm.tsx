// app/components/purchasecomponents/PaymentForm.tsx
import React, { useState, useEffect, useRef } from 'react';
import { CoinPackage } from '../../types/coinpackage';
import PayPalButton from '../PayPalButtons';
import styles from './PaymentForm.module.css';
import FeaturedPackage from './FeaturedPackage';

interface PaymentFormProps {
    product: CoinPackage;
    handlePaymentSuccess: (newCoinBalance: number) => void;
    handleCancelPurchase: () => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ product, handlePaymentSuccess, handleCancelPurchase }) => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(false);
    }, []);

    if (isLoading) {
        return <div className={styles.loadingMessage}>Loading...</div>;
    }

    return (
        <div className={styles.paymentFormContainer}>
            <div className={styles.paymentForm}>
                <FeaturedPackage product={product} />
                <PayPalButton 
                    amount={product.discountedprice.toString()} 
                    handlePaymentSuccess={handlePaymentSuccess} 
                    handleCancelPurchase={handleCancelPurchase} 
                />
            </div>
        </div>
    );
};

export default PaymentForm;
