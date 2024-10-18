// app/components/purchasecomponents/CoinPaymentForm.tsx
'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { CoinPackage } from '../../types/coinpackage';
import CoinPayPalButtons from './CoinPayPalButtons';
import styles from './PaymentForm.module.css';
import FeaturedPackage from './FeaturedPackage';
import { Discount } from '@/app/types';

interface PaymentFormProps {
    product: CoinPackage;
    discount: Discount | null;
    handlePaymentSuccess: () => void;
    handleCancelPurchase: () => void;
    onClose: () => void;
}

const CoinPaymentForm: React.FC<PaymentFormProps> = ({ 
    product,
    discount,
    handlePaymentSuccess, 
    handleCancelPurchase,
    onClose
}) => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(false);
    }, []);

    const handleEscapeKey = useCallback((event: KeyboardEvent) => {
        if (event.key === 'Escape') {
            onClose();
        }
    }, [onClose]);

    useEffect(() => {
        document.addEventListener('keydown', handleEscapeKey);
        return () => {
            document.removeEventListener('keydown', handleEscapeKey);
        };
    }, [handleEscapeKey]);

    if (isLoading) {
        return <div className={styles.loadingMessage}>Loading...</div>;
    }

    const calculateDiscountPercent = (originalPrice: number, discountedPrice: number) => {
        return Math.round((1 - (discountedPrice / originalPrice)) * 100);
    };

    const calculateBestOffer = () => {
        let bestPrice = product.discountedprice;
        let bestOfferDescription = '';
        let bestOfferDiscount = undefined;

        if (!discount) {
            return { bestPrice, bestOfferDescription, bestOfferDiscount };
        }

        const discountPrice = discount.amount 
            ? product.price - discount.amount 
            : product.price * (1 - (discount.percent / 100));

        if (discountPrice < bestPrice) {
            bestPrice = discountPrice;
            bestOfferDescription = `Your special offer: ${discount.description}`;
            bestOfferDiscount = discount;
        }

        return { bestPrice, bestOfferDescription, bestOfferDiscount };
    };

    const { bestPrice, bestOfferDescription, bestOfferDiscount } = calculateBestOffer();

    return (
        <div className={styles.paymentFormContainer}>
            <div className={styles.paymentForm}>
                <button 
                    className={styles.closeButton} 
                    onClick={() => {
                        onClose();
                    }}
                    aria-label="Close"
                >
                    &times;
                </button>
                <FeaturedPackage product={product} />
                <p className={styles.originalPrice}>Price: ${Number(product.price).toFixed(2)}</p>
                {bestOfferDiscount ? (
                    <p className={styles.discountDescription}>
                        Your price: ${bestPrice}<br />
                        {bestOfferDescription}
                    </p>
                ) : (
                    <p className={styles.finalPrice}>Your Price: ${bestPrice}</p>
                )}
                <CoinPayPalButtons
                    key={bestPrice}
                    amount={bestPrice.toString()}
                    packageId={product.coinpackageid}
                    handlePaymentSuccess={handlePaymentSuccess}
                    handleCancelPurchase={handleCancelPurchase}
                />
            </div>
        </div>
    );
};

export default CoinPaymentForm;
