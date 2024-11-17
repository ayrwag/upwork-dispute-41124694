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
    tooltip: { 
      trigger: 'axis',
      backgroundColor: 'var(--white)',
      borderColor: 'var(--bright-border)',
      textStyle: {
        color: 'var(--primary-dark)'
      }
    },
    xAxis: {
      type: 'category',
      data: data.dates,
      axisLabel: { color: 'var(--primary-dark)' },
      axisLine: {
        lineStyle: {
          color: 'var(--primary-dark)'
        }
      }
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: 'var(--primary-dark)' },
      axisLine: {
        lineStyle: {
          color: 'var(--primary-dark)'
        }
      }
    },
    series: [{
      data: data.values,
      type: 'line',
      lineStyle: {
        width: 3,
        color: 'var(--accent-color-blue)'
      },
      itemStyle: {
        color: 'var(--accent-color-blue)',
        borderWidth: 2
      },
      symbol: 'circle',
      symbolSize: 8,
      emphasis: {
        scale: 1.5,
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(0,0,0,0.3)'
        }
      }
    }]
  };

  return <ReactECharts option={option} />;
};

export default LineChart;
