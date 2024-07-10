import React from 'react';
import styles from './PaymentForm.module.css';
import Image from 'next/image';
import { MembershipType } from '../../types/';

interface FeaturedMembershipProps {
    membershipType: MembershipType;
    bestPrice: number | undefined;
}

const FeaturedMembership: React.FC<FeaturedMembershipProps> = ({ membershipType, bestPrice }) => {
    return (
        <div className="featuredPackage">
            <h2 className={styles.paymentFormTitle}>Payment for:<br/>{membershipType.name}</h2>
            <p className={styles.productDescription}>{membershipType.description}</p>
            <Image src={membershipType.imageurl} alt={membershipType.imagealttext || 'Membership image'} width={150} height={150} className={styles.membershipImage} />
            {bestPrice && bestPrice < membershipType.price ? (
                <>
                    <p className={styles.membershipPrice}>
                        Price: <span className={styles.strikethrough}>${Number(membershipType.price).toFixed(2)}</span>
                    </p>
                    <p className={styles.discountedPrice}><strong>Your Price: ${Number(bestPrice).toFixed(2)}</strong></p>
                </>
            ) : (
                <p className={styles.membershipPrice}>Price: ${Number(membershipType.price).toFixed(2)}</p>
            )}
        </div>
    );
};

export default FeaturedMembership;
