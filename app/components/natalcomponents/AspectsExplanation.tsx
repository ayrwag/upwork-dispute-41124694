// app/components/natalcomponents/AspectsExplanation.tsx
import React from 'react';
import styles from '../../natalchart/Page.module.css';

const AspectsExplanation: React.FC = () => {
  return (
    <div className={styles.explanationContent}>
      <h3>Key Aspects</h3>
      <p>
        The aspects between planets reveal how they interact and influence your life:
      </p>
      <ul className={styles.aspectsList}>
        <li>
          <strong>Conjunction</strong>: Planets close together in the chart, merging their energies.
        </li>
        <li>
          <strong>Sextile (60°)</strong>: Harmonious opportunities and natural talent.
        </li>
        <li>
          <strong>Square (90°)</strong>: Dynamic tension that encourages growth through challenges.
        </li>
        <li>
          <strong>Trine (120°)</strong>: Smooth flow of energy and innate abilities.
        </li>
        <li>
          <strong>Opposition (180°)</strong>: A polarizing influence that requires balance.
        </li>
      </ul>
    </div>
  );
};

export default AspectsExplanation;
