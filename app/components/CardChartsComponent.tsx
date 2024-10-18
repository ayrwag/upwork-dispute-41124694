// app/components/CardChartsComponent.tsx
'use client';
import React, { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import axios from 'axios';
import { useUserStore } from '../store/userStore';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '../../lib/utils';
import { useRouter } from 'next/navigation';

interface CardStat {
  deckId: string;
  deckName: string;
  totalCards: string;
  cardsDrawn: string;
  cardId: string;
  cardTitle: string;
  timesDrawn: string;
  suit: string | null;
  suitCount: string;
}

interface HeatMapData {
  deckAndSuit: string;
  rankIndex: number;
  timesDrawn: number;
  cardTitle: string;
}

const Charts: React.FC = () => {
  const [data, setData] = useState<CardStat[]>([]);
  const [loading, setLoading] = useState(true);
  const token = useAuthConfig();
  const user = useUserStore((state) => state.user);
  const router = useRouter();

  useEffect(() => {
    if (!token || token === 'invalid token') return;
    if (!user) {
      return;
    }
    const fetchData = async () => {
      const headers = createAuthHeaders(token);
      const id = user.userId;
      const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/stats/card/${id}`;
      try {
        const response = await axios.get<CardStat[]>(url, headers);
        setData(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
        router.push('/error');
      }
    };

    fetchData();
  }, [user, token, router]);

  const rankToIndex = (cardTitle: string): number => {
    const rankMap: { [key: string]: number } = {
      'Ace': 1, 'Two': 2, 'Three': 3, 'Four': 4, 'Five': 5, 'Six': 6,
      'Seven': 7, 'Eight': 8, 'Nine': 9, 'Ten': 10, 'Page': 11, 'Knight': 12,
      'Queen': 13, 'King': 14
    };
    const majorArcanaMap: { [key: string]: number } = {
      'The Fool': 1, 'The Magician': 2, 'The High Priestess': 3, 'The Empress': 4,
      'The Emperor': 5, 'The Hierophant': 6, 'The Lovers': 7, 'The Chariot': 8,
      'Strength': 9, 'The Hermit': 10, 'Wheel of Fortune': 11, 'Justice': 12,
      'The Hanged Man': 13, 'Death': 14, 'Temperance': 15, 'The Devil': 16,
      'The Tower': 17, 'The Star': 18, 'The Moon': 19, 'The Sun': 20,
      'Judgment': 21, 'The World': 22
    };
    const titleToFind = cardTitle.split(' ')[0];
    let response = rankMap[titleToFind] || 0; // Default to 0
    if (response === 0) {
        response = majorArcanaMap[cardTitle] || 0; // Default to 0
    }
    return response;
  };

  const transformData = (): HeatMapData[] => {
    return data.map(item => ({
      deckAndSuit: `${item.deckName}\n${item.suit || 'Major Arcana'}`,
      rankIndex: rankToIndex(item.cardTitle),
      timesDrawn: parseInt(item.timesDrawn, 10),
      cardTitle: item.cardTitle
    }));
  };

  const totalCardsDrawn = transformData().reduce((sum, item) => sum + item.timesDrawn, 0);
  const formattedTotalCardsDrawn = totalCardsDrawn.toLocaleString();

  // Create a map for easy lookup of card titles
  const cardTitleMap = new Map<string, string>();
  transformData().forEach(item => {
    const key = `${item.rankIndex - 1},${item.deckAndSuit}`;
    cardTitleMap.set(key, item.cardTitle);
  });

  const options = {
    title: {
      text: 'Cards You Have Drawn',
      subtext: `Total Cards Drawn: ${formattedTotalCardsDrawn}`,
      subtextStyle: { color: '#000' },
      left: 'left'
    },
    tooltip: {
      position: 'top',
      formatter: (params: any) => {
        const key = `${params.data[0]},${params.data[1]}`;
        const cardTitle = cardTitleMap.get(key) || 'Unknown';
        return `Card: ${cardTitle}<br/>Times Drawn: ${params.data[2]}`;
      }
    },
    animation: true,
    grid: {
      height: '50%',
      top: '10%'
    },
    xAxis: {
      type: 'category',
      data: Array.from({ length: 22 }, (_, i) => i + 1), // 22 positions for ranks
      splitArea: {
        show: true
      },
      axisLabel: {
        color: '#000'
      }
    },
    yAxis: {
      type: 'category',
      data: Array.from(new Set(transformData().map(item => item.deckAndSuit))).sort(),
      splitArea: {
        show: true
      },
      axisLabel: {
        color: '#000'
      }
    },
    visualMap: {
      min: 0,
      max: Math.max(...transformData().map(item => item.timesDrawn)),
      calculable: true,
      orient: 'horizontal',
      left: 'center',
      bottom: '15%',
      inRange: {
        color: ['#E6E6FA', '#D8BFD8', '#9370DB', '#7B68EE', '#6A0DAD']
      }
    },
    series: [{
      name: 'Times Drawn',
      type: 'heatmap',
      data: transformData().map(item => [item.rankIndex - 1, item.deckAndSuit, item.timesDrawn]), // map to 0-indexed data
      label: {
        show: true
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }]
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      {data.length > 0 ? (
        <ReactECharts option={options} style={{ height: '700px', width: '100%' }} />
      ) : (
        <div>Reading analytics will be available starting after your first reading.</div>
      )}
    </>
  );
};

export default Charts;
