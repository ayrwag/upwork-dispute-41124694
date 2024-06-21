import React from 'react';
import styles from './PaymentForm.module.css';
import Image from 'next/image';
import { CoinPackage } from '../../types/coinpackage';
import CloudCoin from '../../../public/icons/cloudcoin.svg';

interface FeaturedPackageProps {
    product: CoinPackage;
}

const FeaturedPackage: React.FC<FeaturedPackageProps> = ({ product }) => {
    return (
        <div className="featuredPackage">
            <h2 className={styles.paymentFormTitle}>Payment for:<br/>{product.name}</h2>
            <p className={styles.productDescription}>{product.description}</p>
            <Image src={CloudCoin} alt="Product Image" width={50} height={50} className={styles.productImage} />
            <p className={styles.productPrice}>Price: ${Number(product.price).toFixed(2)}</p>
            {Number(product.price) !== Number(product.discountedprice) && (
                <p className={styles.discountedPrice}><strong>Discounted Price: ${Number(product.discountedprice).toFixed(2)}</strong></p>
            )}
        </div>
    );
};

export default FeaturedPackage;