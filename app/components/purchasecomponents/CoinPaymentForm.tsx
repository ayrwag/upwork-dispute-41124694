// app/components/purchasecomponents/CoinPaymentForm.tsx
import React, { useState, useEffect } from 'react';
import { CoinPackage } from '../../types/coinpackage';
import CoinPayPalButtons from './CoinPayPalButtons';
import styles from './PaymentForm.module.css';
import FeaturedPackage from './FeaturedPackage';

interface PaymentFormProps {
    product: CoinPackage;
    handlePaymentSuccess: () => void;
    handleCancelPurchase: () => void;
    onClose: () => void;
}

const CoinPaymentForm: React.FC<PaymentFormProps> = ({ 
    product, 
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
                <FeaturedPackage product={product} />
                <CoinPayPalButtons
                    key={product.discountedprice.toString()}
                    amount={product.discountedprice.toString()} 
                    handlePaymentSuccess={handlePaymentSuccess} 
                    handleCancelPurchase={handleCancelPurchase} 
                />
            </div>
        </div>
    );
};

export default CoinPaymentForm;
