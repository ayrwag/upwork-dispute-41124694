import React from 'react';
import styles from './PackagePriceSection.module.css';
import { CoinPackage } from '../../types/coinpackage';
import CustomButton from '../CustomButton';
import { Discount, Offer } from '@/app/types';

interface ProductPriceSectionProps {
    product: CoinPackage;
    bestPrice: number;
    bestOfferDescription: string;
    bestOfferDiscount: Discount | undefined;
    calculateDiscountPercent: number;
    offers: Offer[];
    userRoleId: number;
    onSelectProduct: (product: CoinPackage, discount?: Discount) => void;
}

const PackagePriceSection: React.FC<ProductPriceSectionProps> = ({
    product,
    bestPrice,
    bestOfferDescription,
    bestOfferDiscount,
    calculateDiscountPercent,
    offers,
    userRoleId,
    onSelectProduct
}) => {
    const customButtonStyle = {
        color: '#043c71',
        paddingLeft: '1rem',
        paddingRight: '1rem',
        backgroundColor: '#ffffff',
        width: '12vw',
        zIndex: 50,
    };

    return (
        <div className={styles.priceSection}>
            {bestPrice < Number(product.discountedprice) ? (
                <>
                    <p>
                        <span className={styles.originalPrice}>${Number(product.price).toFixed(2)}</span>
                        <span className={styles.discountedPrice}>${bestPrice.toFixed(2)}</span>
                        {bestOfferDiscount && bestOfferDiscount.percent ? (
                            <span className={styles.savePercentage}>(save {bestOfferDiscount.percent}%)</span>
                        ) : (
                            <span className={styles.savePercentage}>(save {calculateDiscountPercent}%)</span>
                        )}
                    </p>
                    <p className={styles.offerDescription}>{bestOfferDescription}</p>
                    {userRoleId !== 6 && (
                        <CustomButton 
                            onClick={() => onSelectProduct(product, bestOfferDiscount)}
                            buttonText="Select"
                            type='submit'
                            overrideStyles={customButtonStyle}
                        />
                    )}
                </>
            ) : (
                <>
                    {Number(product.price) !== Number(product.discountedprice) ? (
                        <>
                            <p>
                                <span className={styles.originalPrice}>${Number(product.price).toFixed(2)}</span>
                                <span className={styles.discountedPrice}>${Number(product.discountedprice).toFixed(2)}</span>
                                <span className={styles.savePercentage}>(save {calculateDiscountPercent}%)</span>
                            </p>
                        </>
                    ) : (
                        <p className={styles.discountedPrice}>${Number(product.price).toFixed(2)}</p>
                    )}
                    {userRoleId !== 6 && (
                        <CustomButton 
                            onClick={() => onSelectProduct(product)}
                            buttonText="Select"
                            type='submit'
                            overrideStyles={customButtonStyle}
                        />
                    )}
                </>
            )}
        </div>
    );
};

export default PackagePriceSection;
