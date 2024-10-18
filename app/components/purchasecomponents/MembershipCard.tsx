// app/components/purchasecomponents/MembershipCard.tsx
'use client';
import React, { useState } from 'react';
import styles from './Membership.module.css';
import { MembershipType } from '../../types';
import { Offer } from '@/app/types';
import Image from 'next/image';

interface MembershipCardProps {
  membershipType: MembershipType;
  highlights: string[];
  details: string[];
  offers: Offer[];
  onSelect: (membershipType: MembershipType, bestOfferId: number | null, bestPrice: number) => void;
  onCompare: (title: string) => void;
  isComparing: boolean;
  isDisabled: boolean;
  isSelectable: boolean;
}

interface BestOffer {
  price: number;
  description: string;
  offerId: number | null;
}

const formatDuration = (duration: string): string => {
  if (duration === 'unlimited') {
    return 'UNLIMITED';
  }

  const value = duration.slice(0, -1);
  const unit = duration.slice(-1);

  if (unit === 'm') {
    return `${value} MONTH${value === '1' ? '' : 'S'}`;
  }

  if (unit === 'y') {
    return `${value} YEAR${value === '1' ? '' : 'S'}`;
  }

  return duration.toUpperCase();
};

const MembershipCard: React.FC<MembershipCardProps> = ({
  membershipType,
  highlights,
  details,
  offers,
  onSelect,
  onCompare,
  isComparing,
  isDisabled,
  isSelectable
}) => {
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  const initialItems = 4;
  const displayedItems = expanded ? 
    [...highlights, ...details] : 
    [...highlights, ...details].slice(0, initialItems);
  const firstColumnItems = displayedItems.slice(0, Math.ceil(displayedItems.length / 2));
  const secondColumnItems = displayedItems.slice(Math.ceil(displayedItems.length / 2));

  const bestOffer = offers.length > 0
    ? offers.reduce<BestOffer>((best, offer) => {
        let discountedPrice;
        if (offer.Discount.amount) {
          discountedPrice = membershipType.price - offer.Discount.amount;
        } else if (offer.Discount.percent) {
          discountedPrice = parseFloat((membershipType.price * (1 - offer.Discount.percent / 100)).toFixed(2));
        } else {
          discountedPrice = membershipType.price;
        }
        if (discountedPrice < best.price) {
          return {
            price: discountedPrice,
            description: offer.Discount.description,
            offerId: offer.offerid
          };
        }
        return best;
      }, { price: membershipType.price, description: '', offerId: null })
    : { price: membershipType.price, description: '', offerId: null };

  const bestPrice = bestOffer.price;
  const bestOfferDescription = bestOffer.description;
  const bestOfferId = bestOffer.offerId;

  return (
    <div className={styles.membershipCard}>
      <h2 className={styles.centered}>{formatDuration(membershipType.duration)}</h2>
      <h3 className={styles.centered}>{membershipType.name}</h3>
      <div className={styles.priceSection}>
        {bestPrice < Number(membershipType.price) && isSelectable ? (
          <>
            <p>
              <span className={styles.originalPrice}>${Number(membershipType.price).toFixed(2)}</span>
              <span className={styles.discountedPrice}>${bestPrice.toFixed(2)}</span>
            </p>
            <p className={styles.offerDescription}>{bestOfferDescription}</p>
          </>
        ) : (
          <p className={styles.centered}>{membershipType.price}</p>
        )}
      </div>
      {membershipType.imageurl ? (
        <div className={styles.membershipImage}>
          <Image src={membershipType.imageurl} width={90} height={90} alt={membershipType.imagealttext || 'Membership image'} />
        </div>
      ) : (
        <div className={styles.noImage}>Image not available</div>
      )}
      <div className={styles.cardContent}>
        <div className={styles.column}>
          <ul>
            {firstColumnItems.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
        <div className={styles.column}>
          <ul>
            {secondColumnItems.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles.cardActions}>
        <a className={styles.moreInfoLink} onClick={toggleExpand}>
          {expanded ? 'Less' : 'More info'}
        </a>
        {isSelectable && (
          <button className={styles.selectButton} 
            onClick={() => onSelect(membershipType, bestOfferId, bestPrice)}>Select
          </button>
        )}
        <label 
          className={styles.compareCheckbox} 
          style={{ color: isDisabled && !isComparing ? 'gray' : 'inherit' }}
        >
          <input 
            type="checkbox" 
            checked={isComparing} 
            onChange={() => onCompare(membershipType.name)} 
            disabled={isDisabled && !isComparing}
          />&nbsp;Compare
        </label>
      </div>
    </div>
  );
};

export default MembershipCard;
