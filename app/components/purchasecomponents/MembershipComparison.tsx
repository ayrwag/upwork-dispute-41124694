import React from 'react';
import styles from './Membership.module.css';

interface MembershipComparisonProps {
  comparison: string[];
  selectedOptions: { title: string; features: string[] }[] | null;
  allFeatures: string[];
}

const MembershipComparison: React.FC<MembershipComparisonProps> = ({ comparison, selectedOptions, allFeatures }) => {
  return (
    <div className={styles.tableContainer}>
      <h2 className={styles.tableHeading}>Comparison</h2>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.h2}>Feature</th>
            <th className={styles.h2}>{comparison[0]}</th>
            <th className={styles.h2}>{comparison[1]}</th>
          </tr>
        </thead>
        <tbody>
          {allFeatures.map((feature, index) => (
            <tr key={index}>
              <td className={styles.feature}>{feature}</td>
              {selectedOptions && (
                <>
                  <td>{selectedOptions[0].features.includes(feature) ? '✔' : ''}</td>
                  <td>{selectedOptions[1].features.includes(feature) ? '✔' : ''}</td>
                </>
             )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MembershipComparison;
