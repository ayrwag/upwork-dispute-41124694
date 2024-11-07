import React from 'react';
import styles from './FeaturedPackage.module.css';
import Image from 'next/image';
import { CoinPackage } from '../../types/coinpackage';

interface FeaturedPackageProps {
    product: CoinPackage;
}

const FeaturedPackage: React.FC<FeaturedPackageProps> = ({ product }) => {
    return (
        <div className={styles.featuredPackage}>
            <h2 className={styles.paymentFormTitle}>Payment for:<br/>{product.name}</h2>
            <p className={styles.productDescription}>{product.description}</p>
            <Image src='/icons/cloudcoin.svg' alt="Product Image" width={50} height={50} className={styles.productImage} />
        </div>
    );
};

export default FeaturedPackage;