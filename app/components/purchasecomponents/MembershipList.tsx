import React, { useState } from 'react';
import MembershipCard from './MembershipCard';
import MembershipComparison from './MembershipComparison';
import { features, membershipOptions, MembershipOption } from './MembershipOptions';
import styles from './Membership.module.css';

interface SelectedMembership {
  title: string;
  price: string;
}

const getFeatures = (featureIds: string): string[] => {
  return featureIds.split(',').map(id => {
    const feature = features.find(f => f.ID.toString() === id);
    return feature ? feature.Description : '';
  });
};

const MembershipList: React.FC = () => {
  const [selectedMembership, setSelectedMembership] = useState<SelectedMembership | null>(null);
  const [comparison, setComparison] = useState<string[]>([]);

  const handleSelect = (title: string, price: string) => {
    setSelectedMembership({ title, price });
  };

  const handleCompare = (title: string) => {
    setComparison(prevComparison => {
      if (prevComparison.includes(title)) {
        return prevComparison.filter(item => item !== title);
      } else if (prevComparison.length < 2) {
        return [...prevComparison, title];
      } else {
        return prevComparison;
      }
    });
  };

  const selectedOptions = Object.keys(membershipOptions)
    .filter(key => comparison.includes(key))
    .map(key => ({
      title: key,
      ...membershipOptions[key],
      features: getFeatures(membershipOptions[key].Features)
    }));

  const allFeatures = Array.from(new Set(selectedOptions.flatMap(option => option.features)));

  return (
    <>
      <div className={styles.membershipList}>
        {Object.keys(membershipOptions).map((key, index) => {
          const membership = membershipOptions[key];
          return (
            <MembershipCard
              key={index}
              title={key}
              duration={membership.Notes}
              price={`$${membership.Cost}`}
              highlights={getFeatures(membership.Features).slice(0, 3)} // Show first 3 features as highlights
              details={getFeatures(membership.Features).slice(3)} // Rest as details
              onSelect={handleSelect}
              onCompare={handleCompare}
              isComparing={comparison.includes(key)}
              isDisabled={comparison.length === 2}
            />
          );
        })}
      </div>
      {comparison.length === 2 && (
        <div className={styles.comparisonList}>
          <MembershipComparison 
            comparison={comparison}
            selectedOptions={selectedOptions}
            allFeatures={allFeatures}
          />
        </div>
      )}
    </>
  );
};

export default MembershipList;
