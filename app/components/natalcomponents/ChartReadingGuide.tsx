// app/components/natalcomponents/ChartReadingGuide.tsx
import React from 'react';
import styles from '../../natalchart/Page.module.css';

interface ChartReadingGuideProps {
  isPolling: boolean;
}

const ChartReadingGuide: React.FC<ChartReadingGuideProps> = ({ isPolling }) => {
  return (
    <div className={styles.explanationContent}>
      <h3>How to Read Your Chart</h3>
      <p>
        Your natal chart is a map of the sky at the moment of your birth. It shows the positions of 
        the planets, the Sun, and the Moon, as well as their relationships to each other.
      </p>
      <p>
        The chart is divided into 12 houses, each representing different areas of your life. 
        The planets placed in these houses influence how their energies manifest in your life.
      </p>
      <p>
        The combination of your Sun, Moon, and Ascending signs provides the foundation of your personality. 
        The planets and their aspects add layers of complexity, revealing your strengths, challenges, and areas of focus.
      </p>
      <p>
        Use this chart as a tool for self-reflection and understanding your unique journey in life.
      </p>
      {isPolling && (
        <p style={{ fontStyle: 'italic' }}>
          (Your detailed interpretation is being generated and will appear soon.)
        </p>
      )}
    </div>
  );
};

export default ChartReadingGuide;
