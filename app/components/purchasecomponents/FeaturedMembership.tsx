import React, { useEffect, useRef } from 'react';
import styles from './PaymentForm.module.css';
import Image from 'next/image';
import { MembershipType } from '../../types/membershiptype';

interface FeaturedMembershipProps {
    membership: MembershipType;
}

const FeaturedMembership: React.FC<FeaturedMembershipProps> = ({ membership }) => {
    return (
        <div className="featuredPackage">
            <h2 className={styles.paymentFormTitle}>Payment for:<br/>{membership.name}</h2>
            <p className={styles.productDescription}>{membership.description}</p>
            <Image src={membership.image} alt="Membership Image" width={150} height={150} className={styles.membershipImage} />
            <p className={styles.membershipPrice}>Price: ${Number(membership.price).toFixed(2)}</p>
            {Number(membership.price) !== Number(membership.discountedprice) && (
                <p className={styles.discountedPrice}><strong>Discounted Price: ${Number(membership.discountedprice).toFixed(2)}</strong></p>
            )}
        </div>
    );
};

export default FeaturedMembership;
