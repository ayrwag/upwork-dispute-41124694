// app/components/CloudCoinAnalyticsComponent.tsx
"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useUserStore } from "../store/userStore";
import { useAuthConfig } from "../hooks/useAuthConfig";
import { createAuthHeaders } from "../../lib/utils";
import LineChart from "./chartcomponents/LineChart";
import BarChart from "./chartcomponents/BarChart";
import PieChart from "./chartcomponents/PieChart";
import { useRouter } from "next/navigation";
import { CoinTransactionSummary } from "../types";
import { useDeviceType } from "../hooks/useDeviceType";
import CoinsSpentBoxChart from "./CoinsSpentBoxChart";

const CloudCoinAnalyticsComponent: React.FC = () => {
  const [data, setData] = useState<CoinTransactionSummary[]>([]);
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
      const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/cointransactions/user/${id}`;
      try {
        const response = await axios.get(url, headers);
        setData(response.data);
      } catch (error) {
        console.error("No coin transactions were found.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, token, router]);

  const processSummaries = (transactions: CoinTransactionSummary[]) => {
    const summaryMap = transactions.reduce(
      (acc: Record<string, number>, txn) => {
        if (txn.amount < 0) {
          if (txn.description in acc) {
            acc[txn.description] += Math.abs(Number(txn.amount));
          } else {
            acc[txn.description] = Math.abs(Number(txn.amount));
          }
        }
        return acc;
      },
      {},
    );

    return Object.keys(summaryMap).map((key) => ({
      value: summaryMap[key],
      name: key,
    }));
  };

  const processDailiesValues = (
    transactions: CoinTransactionSummary[],
    categories: string[],
  ) => {
    const dailyCounts = categories.map(() => 0);
    const dailyMap = transactions.reduce(
      (acc: Record<string, number>, txn) => {
        if (txn.type === "Read") {
          const date = txn.timestamp.split("T")[0];
          const amount = Math.abs(Number(txn.amount));
          if (date in acc) {
            acc[date] += amount;
          } else {
            acc[date] = amount;
          }
        }
        return acc;
      },
      {} as Record<string, number>,
    );

    categories.forEach((date, index) => {
      dailyCounts[index] = dailyMap[date] || 0;
    });

    return dailyCounts;
  };

  const processDayOfWeek = (transactions: CoinTransactionSummary[]) => {
    const coinsSpentByDay = Array(7).fill(0);

    transactions.forEach((txn) => {
      const day = new Date(txn.timestamp).getDay();
      if (Number(txn.amount) < 0) {
        coinsSpentByDay[day] += Math.abs(Number(txn.amount));
      }
    });

    return coinsSpentByDay;
  };

  const processRunningTotal = (transactions: CoinTransactionSummary[]) => {
    let total = 0;
    const sortedTransactions = [...transactions].sort(
      (a, b) =>
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
    );

    const allTotals = sortedTransactions.map((txn) => {
      total += Number(txn.amount);
      return {
        date: txn.timestamp.split("T")[0],
        total,
      };
    });
    return isMobile ? allTotals.slice(-30) : allTotals;
  };

  if (loading) {
    return <div>Loading Cloud Coin Analytics...</div>;
  }

  const runningTotal = processRunningTotal(data);
  const summaries = processSummaries(data);
  const dailiesCategories = Array.from(
    new Set(data.map((txn) => txn.timestamp.split("T")[0])),
  ).sort();
  const dailiesValues = isMobile
    ? dailiesCategories
        .slice(-30)
        .map((date) => processDailiesValues(data, [date])[0])
    : processDailiesValues(data, dailiesCategories);
  const coinsSpentByDay = processDayOfWeek(data);

  return (
    <>
      {data.length > 0 ? (
        <div className="space-y-6">
          <h2 className="mb-6 text-center text-2xl font-bold">
            Cloud Coin Analytics
          </h2>

          {summaries.length > 0 && (
            <div className="space-y-6">
              {isMobile ? (
                <CoinsSpentBoxChart data={summaries} />
              ) : (
                <PieChart
                  data={summaries}
                  title="Cloud Coins Spent by Spread Type"
                />
              )}
            </div>
          )}

          <div className="space-y-6">
            <LineChart
              data={{
                dates: runningTotal.map((t) => t.date),
                values: runningTotal.map((t) => t.total),
              }}
              title="Cloud Coin Balance Over Time"
            />
          </div>

          <div className="space-y-6">
            <BarChart
              data={dailiesValues}
              title="Cloud Coins Spent Daily"
              categories={
                isMobile ? dailiesCategories.slice(-30) : dailiesCategories
              }
            />
          </div>

          <div className="space-y-6">
            <BarChart
              data={coinsSpentByDay}
              title="Cloud Coins Spent by Day of Week"
              categories={[
                "Sunday",
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
              ]}
            />
          </div>
        </div>
      ) : (
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold">Cloud Coin Analytics</h2>
          <p>
            No Cloud Coin transactions found. Start making readings to see your
            spending patterns and balance trends.
          </p>
        </div>
      )}
    </>
  );
};

export default CloudCoinAnalyticsComponent;
