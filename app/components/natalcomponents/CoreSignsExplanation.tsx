// app/components/natalcomponents/CoreSignsExplanation.tsx
import React from 'react';
import styles from '../../natalchart/Page.module.css';

interface CoreSignsExplanationProps {
  sunsign: string;
  moonsign: string;
  ascendantsign: string;
}

const CoreSignsExplanation: React.FC<CoreSignsExplanationProps> = ({
  sunsign,
  moonsign,
  ascendantsign
}) => {
  return (
    <div className={styles.explanationContent}>
      <h3>Your Core Signs</h3>
      <div className={styles.signSection}>
        <strong>Sun Sign ({sunsign}):</strong> Your core identity and ego. It represents 
        your purpose in life, your conscious mind, and how you express your will.
      </div>
      <div className={styles.signSection}>
        <strong>Moon Sign ({moonsign}):</strong> Your emotional nature and subconscious mind.
        It reflects your inner emotional needs and instinctive reactions.
      </div>
      <div className={styles.signSection}>
        <strong>Ascending Sign ({ascendantsign}):</strong> How you present yourself to others
        and the first impressions you make. It&apos;s the mask you wear in public.
      </div>
    </div>
  );
};

export default CoreSignsExplanation;
