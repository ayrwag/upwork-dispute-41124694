// app/components/CoinsSpentBoxChart.tsx
import React from 'react';
import styles from './CoinsSpentBoxChart.module.css';

interface CoinsSpentBoxChartProps {
  data: {
    name: string;
    value: number;
  }[];
}

const CoinsSpentBoxChart: React.FC<CoinsSpentBoxChartProps> = ({ data }) => {
  const maxSpent = Math.max(...data.map((item) => item.value));

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Cloud Coins Spent by Spread Type</h3>
      {data
        .sort((a, b) => b.value - a.value)
        .map((summary, index) => {
          const percentage = (summary.value / maxSpent) * 100;
          return (
            <div
              key={index}
              className={styles.box}
              style={{
                '--percentage': `${percentage}%`
              } as React.CSSProperties}
            >
              <span>{summary.name}</span>
              <span>{summary.value}</span>
            </div>
          );
        })}
    </div>
  );
};

export default CoinsSpentBoxChart;
