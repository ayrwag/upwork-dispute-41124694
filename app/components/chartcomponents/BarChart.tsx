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
    xAxis: { 
      type: 'category', 
      data: categories,
      axisLabel: {
        color: '#000',
      },
    },
    yAxis: { 
      type: 'value',
      axisLabel: {
        color: '#000',
      },
    },
    series: [{ 
      data, 
      label: {
        show: true,
        color: '#000',
        borderColor: 'transparent',
        borderWidth: 0,
        shadowBlur: 0,
        shadowColor: 'transparent',
      },
      type: 'bar' 
    }],
  };

  return <ReactECharts option={option} />;
};

export default BarChart;
