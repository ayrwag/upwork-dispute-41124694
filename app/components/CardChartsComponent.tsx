// app/components/CardChartsComponent.tsx
"use client";
import React, { useEffect, useState } from "react";
import ReactECharts from "echarts-for-react";
import axios from "axios";
import { useUserStore } from "../store/userStore";
import { useAuthConfig } from "../hooks/useAuthConfig";
import { createAuthHeaders } from "../../lib/utils";
import { useRouter } from "next/navigation";
import { useDeviceType } from "../hooks/useDeviceType";
import AnalyticsEmptyState from "./AnalyticsEmptyState";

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
  const deviceType = useDeviceType();
  const isMobile = deviceType === "mobile";

  useEffect(() => {
    if (!token || token === "invalid token") return;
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
        router.push("/error");
      }
    };

    fetchData();
  }, [user, token, router]);

  const rankToIndex = (cardTitle: string): number => {
    // Define mappings for card ranks and major arcana
    const rankMap: { [key: string]: number } = {
      Ace: 1,
      Two: 2,
      Three: 3,
      Four: 4,
      Five: 5,
      Six: 6,
      Seven: 7,
      Eight: 8,
      Nine: 9,
      Ten: 10,
      Page: 11,
      Knight: 12,
      Queen: 13,
      King: 14,
    };
    const majorArcanaMap: { [key: string]: number } = {
      "The Fool": 1,
      "The Magician": 2,
      "The High Priestess": 3,
      "The Empress": 4,
      "The Emperor": 5,
      "The Hierophant": 6,
      "The Lovers": 7,
      "The Chariot": 8,
      Strength: 9,
      "The Hermit": 10,
      "Wheel of Fortune": 11,
      Justice: 12,
      "The Hanged Man": 13,
      Death: 14,
      Temperance: 15,
      "The Devil": 16,
      "The Tower": 17,
      "The Star": 18,
      "The Moon": 19,
      "The Sun": 20,
      Judgment: 21,
      "The World": 22,
    };
    const titleToFind = cardTitle.split(" ")[0];
    let response = rankMap[titleToFind] || 0; // Default to 0
    if (response === 0) {
      response = majorArcanaMap[cardTitle] || 0; // Default to 0
    }
    return response;
  };

  const transformData = (): HeatMapData[] => {
    return data.map((item) => ({
      deckAndSuit: `${item.deckName}\n${item.suit || "Major Arcana"}`,
      rankIndex: rankToIndex(item.cardTitle),
      timesDrawn: parseInt(item.timesDrawn, 10),
      cardTitle: item.cardTitle,
    }));
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (data.length === 0) {
    return (
      <AnalyticsEmptyState
        type="cards"
        title="Card Analytics"
        description="Reading analytics will be available starting after your first reading."
      />
    );
  }

  if (isMobile) {
    // Define a mobile-friendly version using grouped blocks by suit
    const groupedData = data.reduce(
      (acc, card) => {
        const suit = card.suit || "Major Arcana";
        if (!acc[suit]) {
          acc[suit] = [];
        }
        acc[suit].push(card);
        return acc;
      },
      {} as Record<string, CardStat[]>,
    );

    const totalCardsDrawn = data.reduce(
      (sum, card) => sum + parseInt(card.timesDrawn, 10),
      0,
    );

    // Color gradient definition (mimicking the desktop heatmap)
    const getColorForFrequency = (frequency: number, maxFrequency: number) => {
      const minColor = [230, 230, 250]; // RGB for light lavender
      const maxColor = [106, 13, 173]; // RGB for deep purple
      const ratio = Math.min(frequency / maxFrequency, 1); // Cap ratio at 1
      const interpolatedColor = minColor.map((c, i) =>
        Math.round(c + ratio * (maxColor[i] - c)),
      );
      return `rgb(${interpolatedColor.join(",")})`;
    };

    const getFontColorForBackground = (
      frequency: number,
      maxFrequency: number,
    ) => {
      const ratio = frequency / maxFrequency;
      return ratio < 0.4 ? "#000" : "#fff"; // Black text for lighter backgrounds, white for darker backgrounds
    };

    const maxFrequency = Math.max(
      ...data.map((card) => parseInt(card.timesDrawn, 10)),
    );

    return (
      <div style={{ padding: "10px" }}>
        <div style={{ textAlign: "center", marginBottom: "10px" }}>
          <strong>Total Cards Drawn: {totalCardsDrawn.toLocaleString()}</strong>
        </div>
        {Object.entries(groupedData).map(([suit, cards]) => (
          <div key={suit} style={{ marginBottom: "20px" }}>
            <h3 style={{ color: "#000", textAlign: "center" }}>{suit}</h3>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                justifyContent: "center",
              }}
            >
              {cards.map((card) => {
                // Adjust card title for readability: Remove "of <Suit>" if present, and remove "The " at the beginning
                let simplifiedTitle = card.cardTitle.includes(" of ")
                  ? card.cardTitle.split(" of ")[0]
                  : card.cardTitle;
                if (simplifiedTitle.startsWith("The ")) {
                  simplifiedTitle = simplifiedTitle.replace(/^The /, "");
                }

                // Color based on frequency using a gradient
                const timesDrawn = parseInt(card.timesDrawn, 10);
                const backgroundColor = getColorForFrequency(
                  timesDrawn,
                  maxFrequency,
                );
                const fontColor = getFontColorForBackground(
                  timesDrawn,
                  maxFrequency,
                );

                return (
                  <div
                    key={card.cardId}
                    style={{
                      width: "80px", // Adjusted width to fit 3 cards per row more appropriately
                      height: "70px",
                      backgroundColor: backgroundColor,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      color: fontColor,
                      fontSize: "12px",
                      textAlign: "center",
                      padding: "5px",
                      borderRadius: "4px",
                    }}
                  >
                    <div>{simplifiedTitle}</div>
                    <div style={{ marginTop: "4px" }}>{timesDrawn}</div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    );
  } else {
    // Desktop heatmap
    const desktopOptions = {
      title: {
        text: "Cards You Have Drawn",
        subtext: `Total Cards Drawn: ${transformData()
          .reduce((sum, item) => sum + item.timesDrawn, 0)
          .toLocaleString()}`,
        subtextStyle: { color: "#000" },
        left: "left",
      },
      tooltip: {
        position: "top",
        formatter: (params: any) => {
          const key = `${params.data[0]},${params.data[1]}`;
          const cardTitle =
            transformData().find(
              (item) =>
                item.rankIndex - 1 === params.data[0] &&
                item.deckAndSuit === params.data[1],
            )?.cardTitle || "Unknown";
          return `Card: ${cardTitle}<br/>Times Drawn: ${params.data[2]}`;
        },
      },
      animation: true,
      grid: {
        height: "50%",
        top: "10%",
      },
      xAxis: {
        type: "category",
        data: Array.from({ length: 22 }, (_, i) => i + 1), // 22 positions for ranks
        splitArea: {
          show: true,
        },
        axisLabel: {
          color: "#000",
        },
      },
      yAxis: {
        type: "category",
        data: Array.from(
          new Set(transformData().map((item) => item.deckAndSuit)),
        ).sort(),
        splitArea: {
          show: true,
        },
        axisLabel: {
          color: "#000",
        },
      },
      visualMap: {
        min: 0,
        max: Math.max(...transformData().map((item) => item.timesDrawn)),
        calculable: true,
        orient: "horizontal",
        left: "center",
        bottom: "15%",
        inRange: {
          color: ["#E6E6FA", "#D8BFD8", "#9370DB", "#7B68EE", "#6A0DAD"],
        },
      },
      series: [
        {
          name: "Times Drawn",
          type: "heatmap",
          data: transformData().map((item) => [
            item.rankIndex - 1,
            item.deckAndSuit,
            item.timesDrawn,
          ]), // map to 0-indexed data
          label: {
            show: true,
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowColor: "rgba(0, 0, 0, 0.5)",
            },
          },
        },
      ],
    };

    return (
      <ReactECharts
        option={desktopOptions}
        style={{ height: "700px", width: "100%" }}
      />
    );
  }
};

export default Charts;
