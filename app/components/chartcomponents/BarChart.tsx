import React from 'react';
import ReactECharts from 'echarts-for-react';

interface BarChartProps {
  data: number[];
  title: string;
  categories: string[];
}

const BarChart: React.FC<BarChartProps> = ({ data, title, categories }) => {
  const option = {
    title: { text: title },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: categories },
    yAxis: { type: 'value' },
    series: [{ data, type: 'bar' }],
  };

  return <ReactECharts option={option} />;
};

export default BarChart;
