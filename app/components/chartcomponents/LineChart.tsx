import React from 'react';
import ReactECharts from 'echarts-for-react';

interface LineChartProps {
  data: {
    dates: string[];
    values: number[];
  };
  title: string;
}

const LineChart: React.FC<LineChartProps> = ({ data, title }) => {
  const option = {
    title: { text: title },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: data.dates },
    yAxis: { type: 'value' },
    series: [{ data: data.values, type: 'line' }],
  };

  return <ReactECharts option={option} />;
};

export default LineChart;
