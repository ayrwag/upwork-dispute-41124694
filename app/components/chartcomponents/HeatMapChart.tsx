import React from 'react';
import * as echarts from 'echarts';

interface HeatMapChartProps {
  data: { card: string; suit: string; timesDrawn: number; deck: string }[];
  title: string;
}

const HeatMapChart: React.FC<HeatMapChartProps> = ({ data, title }) => {
  React.useEffect(() => {
    const chartDom = document.getElementById('main')!;
    const myChart = echarts.init(chartDom);
    const option: echarts.EChartsOption = {
      tooltip: {
        position: 'top',
      },
      grid: {
        height: '50%',
        top: '10%',
      },
      xAxis: {
        type: 'category',
        data: ['Ace', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Page', 'Knight', 'Queen', 'King'],
        splitArea: {
          show: true,
        },
      },
      yAxis: {
        type: 'category',
        data: ['Rider-Waite - Wands', 'Rider-Waite - Swords', 'Rider-Waite - Pentacles', 'Rider-Waite - Cups', 'Rider-Waite - Major Arcana', 'Kitties - Wands', 'Kitties - Swords', 'Kitties - Pentacles', 'Kitties - Cups', 'Kitties - Major Arcana'],
        splitArea: {
          show: true,
        },
      },
      visualMap: {
        min: 0,
        max: 19,
        calculable: true,
        orient: 'horizontal',
        left: 'center',
        bottom: '15%',
      },
      series: [
        {
          name: 'Cards Drawn',
          type: 'heatmap',
          data: data.map((item, index) => [index % 14, Math.floor(index / 14), item.timesDrawn]),
          label: {
            show: true,
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowColor: 'rgba(0, 0, 0, 0.5)',
            },
          },
        },
      ],
    };

    option && myChart.setOption(option);
  }, [data]);

  return (
    <div>
      <h3>{title}</h3>
      <div id="main" style={{ width: '600px', height: '400px' }}></div>
    </div>
  );
};

export default HeatMapChart;
