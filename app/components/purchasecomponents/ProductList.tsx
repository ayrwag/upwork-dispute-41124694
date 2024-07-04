import React from 'react';
import CoinImages from './CoinImages';
import { CoinPackage } from '../../types/coinpackage';
import InfoBox from '../InfoBox';
import styles from './ProductList.module.css';
import CustomButton from '../CustomButton';
import { useUserStore } from '@/app/store/userStore';
interface ProductListProps {
    products: CoinPackage[];
    onSelectProduct: (product: CoinPackage) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, onSelectProduct }) => {
    const minCoinCount = Math.min(...products.map(product => product.coincount));
    const maxCoinCount = Math.max(...products.map(product => product.coincount));
    const user = useUserStore(state => state.user);

    const calculateDiscount = (originalPrice: number, discountedPrice: number) => {
        return Math.round((1 - (discountedPrice / originalPrice)) * 100);
    };

    const customButtonStyle = {
        color: 'var(--primary-color);',
        paddingLeft: '1rem',
        paddingRight: '1rem',
        backgroundColor: '#ffffff',
        width: '12vw'
    };
 
    return (
        <div className={styles.container}>
            <InfoBox>
                <p className={styles.infoBoxText}>
                    Cloud coins are used for purchasing additional readings and activities on our site. While members enjoy up to 3 card interpretations in their daily outlook as part of their membership, these coins provide more opportunities for deeper exploration and engagement.
                </p>
                {user && Number(user.roleId) === 6 && (
                    <p className={styles.infoBoxText}>
                        Coin purchase is not available to you just yet as you are on the waiting list. Please try again once we&apos;re live!
                    </p>
                )}
            </InfoBox>
            <div className={styles.productGrid}>
                {products.map(product => (
                    <div key={product.coinpackageid} className={styles.productCard}>
                        <div className={styles.relative}>
                            <CoinImages coinCount={product.coincount} minCoinCount={minCoinCount} maxCoinCount={maxCoinCount} />
                        </div>
                        <h3 className={styles.productName}>{product.name}</h3>
                        <div className={styles.priceSection}>
                            {Number(product.price) !== Number(product.discountedprice) ? (
                                <>
                                    <p><span className={styles.originalPrice}>${Number(product.price).toFixed(2)}</span>
                                    <span className={styles.discountedPrice}>${Number(product.discountedprice).toFixed(2)}</span>
                                    <span className={styles.savePercentage}>(save {calculateDiscount(Number(product.price), Number(product.discountedprice))}%)</span>
                                    </p>
                                </>
                            ) : (
                                <p className={styles.discountedPrice}>${Number(product.price).toFixed(2)}</p>
                            )}
                        </div>
                        <p className={styles.productDescription}>{product.description}</p>
                        <p className={styles.productCoinCount}>{product.coincount} Coins</p>
                        {user && Number(user.roleId) !== 6 && (
                            <CustomButton 
                                onClick={() => onSelectProduct(product)}
                                buttonText = "Select"
                                type = 'submit'
                                overrideStyles = {customButtonStyle}
                            />
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
