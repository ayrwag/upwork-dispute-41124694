// app/components/AnalyticsEmptyState.tsx
"use client";
import React from "react";
import { useDeviceType } from "../hooks/useDeviceType";

interface AnalyticsEmptyStateProps {
  type: "cards" | "readings" | "coins";
  title: string;
  description: string;
}

const AnalyticsEmptyState: React.FC<AnalyticsEmptyStateProps> = ({
  type,
  title,
  description,
}) => {
  const deviceType = useDeviceType();
  const isMobile = deviceType === "mobile";

  const getExampleData = () => {
    switch (type) {
      case "cards":
        return {
          chartData: [12, 8, 15, 10, 6, 9, 11],
          categories: ["Wands", "Cups", "Swords", "Pentacles", "Major Arcana"],
          exampleCards: [
            { name: "The Fool", frequency: 15, suit: "Major Arcana" },
            { name: "Ace of Cups", frequency: 12, suit: "Cups" },
            { name: "Three of Swords", frequency: 8, suit: "Swords" },
          ],
        };
      case "readings":
        return {
          chartData: [3, 5, 2, 7, 4, 6, 1],
          categories: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
          exampleReadings: [
            { type: "Daily Outlook", count: 12 },
            { type: "Celtic Cross", count: 8 },
            { type: "Three Card", count: 15 },
          ],
        };
      case "coins":
        return {
          chartData: [25, 30, 20, 35, 28, 22, 18],
          categories: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
          exampleTransactions: [
            { type: "Daily Outlook", spent: 25 },
            { type: "Celtic Cross", spent: 50 },
            { type: "Three Card", spent: 15 },
          ],
        };
      default:
        return { chartData: [], categories: [], exampleCards: [] };
    }
  };

  const {
    chartData,
    categories,
    exampleCards,
    exampleReadings,
    exampleTransactions,
  } = getExampleData();

  const renderExampleChart = () => {
    const maxValue = Math.max(...chartData);
    const normalizedData = chartData.map((value) => (value / maxValue) * 100);

    return (
      <div className="mb-6">
        <div className="mb-2 flex h-32 items-end justify-between space-x-1">
          {normalizedData.map((height, index) => (
            <div
              key={index}
              className="flex-1 rounded-t bg-gradient-to-t from-blue-400 to-blue-600 opacity-60"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          {categories.map((category, index) => (
            <span key={index} className="flex-1 text-center">
              {category}
            </span>
          ))}
        </div>
      </div>
    );
  };

  const renderExampleList = () => {
    if (type === "cards" && exampleCards) {
      return (
        <div className="space-y-2">
          {exampleCards.map((card, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded bg-gray-50 p-2 opacity-60"
            >
              <span className="text-sm">{card.name}</span>
              <span className="text-xs text-gray-500">
                {card.frequency} times
              </span>
            </div>
          ))}
        </div>
      );
    }

    if (type === "readings" && exampleReadings) {
      return (
        <div className="space-y-2">
          {exampleReadings.map((reading, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded bg-gray-50 p-2 opacity-60"
            >
              <span className="text-sm">{reading.type}</span>
              <span className="text-xs text-gray-500">
                {reading.count} readings
              </span>
            </div>
          ))}
        </div>
      );
    }

    if (type === "coins" && exampleTransactions) {
      return (
        <div className="space-y-2">
          {exampleTransactions.map((transaction, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded bg-gray-50 p-2 opacity-60"
            >
              <span className="text-sm">{transaction.type}</span>
              <span className="text-xs text-gray-500">
                {transaction.spent} coins
              </span>
            </div>
          ))}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="rounded-lg border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 text-center">
      <div className="mb-4">
        <h3 className="mb-2 text-lg font-semibold text-gray-800">{title}</h3>
        <p className="mb-4 text-sm text-gray-600">{description}</p>
      </div>

      <div className="mb-4">
        <p className="mb-3 text-xs italic text-gray-500">
          Example visualization:
        </p>
        {renderExampleChart()}
      </div>

      <div className="mb-4">
        <p className="mb-3 text-xs italic text-gray-500">
          Example data you&apos;ll see:
        </p>
        {renderExampleList()}
      </div>

      <div className="mt-6">
        <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm text-blue-700">
          <svg
            className="mr-2 h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Start your first reading to see your data here
        </div>
      </div>
    </div>
  );
};

export default AnalyticsEmptyState;
