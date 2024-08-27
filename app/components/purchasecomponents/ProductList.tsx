// app/components/purchasecomponents/ProductList.tsx
import React from 'react';
import CoinImages from './CoinImages';
import { CoinPackage } from '../../types/coinpackage';
import styles from './ProductList.module.css';
import { useUserStore } from '@/app/store/userStore';
import { Discount, Offer } from '@/app/types';
import PackagePriceSection from './PackagePriceSection';

interface ProductListProps {
    products: CoinPackage[];
    onSelectProduct: (product: CoinPackage, discount?: Discount) => void;
    offers: Offer[];
}

const ProductList: React.FC<ProductListProps> = ({ products, onSelectProduct, offers }) => {
    const minCoinCount = Math.min(...products.map(product => product.coincount));
    const maxCoinCount = Math.max(...products.map(product => product.coincount));
    const user = useUserStore(state => state.user);

    const calculateDiscountPercent = (originalPrice: number, discountedPrice: number) => {
        return Math.round((1 - (discountedPrice / originalPrice)) * 100);
    };

    const calculateBestOffer = (productPrice: number, productDiscountedPrice: number) => {
        let bestPrice = productDiscountedPrice;
        let bestOfferDescription = '';
        let bestOfferDiscount = undefined;

        if (!offers) {
            return { bestPrice, bestOfferDescription, bestOfferDiscount };
        }

        offers.forEach(offer => {
            const offerPrice = offer.Discount.amount 
                ? productPrice - offer.Discount.amount 
                : productPrice * (1 - (offer.Discount.percent / 100));

            if (offerPrice < bestPrice) {
                bestPrice = offerPrice;
                bestOfferDescription = `Your special offer: ${offer.Discount.description}`;
                bestOfferDiscount = offer.Discount;
            }
        });

        return { bestPrice, bestOfferDescription, bestOfferDiscount };
    };

    if (!user) return;

    return (
        <div className={styles.container}>
            <div className={styles.infoBox}>
                <p className={styles.infoBoxText}>
                    Cloud coins are used for purchasing additional readings and activities on our site. While members enjoy up to 3 card interpretations in their 
                    daily outlook as part of their membership, these coins provide more opportunities for deeper exploration and engagement.
                </p>
                {user && Number(user.roleId) === 6 && (
                    <p className={styles.infoBoxText}>
                        Coin purchase is not available to you just yet as you are on the waiting list. Please try again once we&apos;re live!
                    </p>
                )}
            </div>
            <div className={styles.productGrid}>
                {products.map(product => {
                    const { bestPrice, bestOfferDescription, bestOfferDiscount } = calculateBestOffer(Number(product.price), Number(product.discountedprice));
                    const discountPercent = calculateDiscountPercent(product.price, bestPrice);
                    return (
                        <div key={product.coinpackageid} className={styles.productCard}>
                            <div className={styles.relative}>
                                <CoinImages coinCount={product.coincount} minCoinCount={minCoinCount} maxCoinCount={maxCoinCount} />
                            </div>
                            <h3 className={styles.productName}>{product.name}</h3>
                            <PackagePriceSection
                                product={product}
                                bestPrice={bestPrice}
                                bestOfferDescription={bestOfferDescription}
                                bestOfferDiscount={bestOfferDiscount}
                                calculateDiscountPercent={discountPercent}
                                offers={offers}
                                userRoleId={Number(user.roleId)}
                                onSelectProduct={onSelectProduct}
                            />
                            <p className={styles.productDescription}>{product.description}</p>
                            <p className={styles.productCoinCount}>{product.coincount} Coins</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ProductList;
