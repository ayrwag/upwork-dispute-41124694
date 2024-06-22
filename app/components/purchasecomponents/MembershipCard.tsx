import React, { useState } from 'react';
import styles from './Membership.module.css';

interface MembershipCardProps {
  title: string;
  duration: string;
  price: string;
  highlights: string[];
  details: string[];
  onSelect: (title: string, price: string) => void;
  onCompare: (title: string) => void;
  isComparing: boolean;
  isDisabled: boolean;
}

const MembershipCard: React.FC<MembershipCardProps> = ({ title, duration, price, highlights, details, onSelect, onCompare, isComparing, isDisabled }) => {
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  const initialItems = 4;
  const displayedItems = expanded ? [...highlights, ...details] : [...highlights, ...details].slice(0, initialItems);
  const firstColumnItems = displayedItems.slice(0, Math.ceil(displayedItems.length / 2));
  const secondColumnItems = displayedItems.slice(Math.ceil(displayedItems.length / 2));

  return (
    <div className={styles.membershipCard}>
      <h2 className={styles.centered}>{duration}</h2>
      <h3 className={styles.centered}>{title}</h3>
      <p className={styles.centered}>{price}</p>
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
        <button className={styles.selectButton} onClick={() => onSelect(title, price)}>Select</button>
        <label className={styles.compareCheckbox} style={{ color: isDisabled && !isComparing ? 'gray' : 'inherit' }}>
          <input 
            type="checkbox" 
            checked={isComparing} 
            onChange={() => onCompare(title)} 
            disabled={isDisabled && !isComparing}
          />&nbsp;Compare
        </label>
      </div>
    </div>
  );
};

export default MembershipCard;
