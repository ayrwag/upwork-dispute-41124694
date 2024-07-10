import React from 'react';
import styles from './PaymentForm.module.css';
import Image from 'next/image';
import { MembershipType } from '../../types/';

interface FeaturedMembershipProps {
    membership: MembershipType;
    bestPrice: number | undefined;
}

const FeaturedMembership: React.FC<FeaturedMembershipProps> = ({ membership, bestPrice }) => {
    return (
        <div className="featuredPackage">
            <h2 className={styles.paymentFormTitle}>Payment for:<br/>{membership.name}</h2>
            <p className={styles.productDescription}>{membership.description}</p>
            <Image src={membership.imageurl} alt={membership.imagealttext || 'Membership image'} width={150} height={150} className={styles.membershipImage} />
            {bestPrice && bestPrice < membership.price ? (
                <>
                    <p className={styles.membershipPrice}>
                        Price: <span className={styles.strikethrough}>${Number(membership.price).toFixed(2)}</span>
                    </p>
                    <p className={styles.discountedPrice}><strong>Your Price: ${Number(bestPrice).toFixed(2)}</strong></p>
                </>
            ) : (
                <p className={styles.membershipPrice}>Price: ${Number(membership.price).toFixed(2)}</p>
            )}
        </div>
    );
};

export default FeaturedMembership;
