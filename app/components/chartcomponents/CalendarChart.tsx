import React from 'react';
import ReactECharts from 'echarts-for-react';

interface CalendarChartProps {
  data: [string, number][];
  title: string;
}

const CalendarChart: React.FC<CalendarChartProps> = ({ data, title }) => {
  const option = {
    title: { top: 30, left: 'center', text: title },
    tooltip: {},
    visualMap: {
      min: 0,
      max: 40,
      type: 'piecewise',
      orient: 'horizontal',
      left: 'center',
      top: 65,
    },
    calendar: {
      top: 120,
      left: 30,
      right: 30,
      cellSize: ['auto', 13],
      range: '2024',
      itemStyle: { borderWidth: 0.5 },
      yearLabel: { show: false },
    },
    series: {
      type: 'heatmap',
      coordinateSystem: 'calendar',
      data,
    },
  };

  return <ReactECharts option={option} />;
};

export default CalendarChart;
