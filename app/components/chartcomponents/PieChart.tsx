import React from 'react';
import ReactECharts from 'echarts-for-react';

interface PieChartProps {
  data: { value: number; name: string }[];
  title: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, title }) => {
  const option = {
    title: { text: title },
    tooltip: { trigger: 'item' },
    legend: { orient: 'vertical', left: 'right' },
    series: [
      {
        name: 'Transactions',
        type: 'pie',
        label: {
          show: true,
          formatter: '{b} : {c}cc ({d}%)',
          borderColor: 'transparent',
          borderWidth: 0,
          shadowBlur: 0,
          shadowColor: 'transparent',
          color: '#000',
        },
        radius: '50%',
        data,
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ],
  };

  return <ReactECharts option={option} />;
};

export default PieChart;
