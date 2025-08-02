// app/components/ReadingChartsComponent.tsx
"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useUserStore } from "../store/userStore";
import { useAuthConfig } from "../hooks/useAuthConfig";
import { createAuthHeaders } from "../../lib/utils";
import LineChart from "./chartcomponents/LineChart";
import BarChart from "./chartcomponents/BarChart";
import PieChart from "./chartcomponents/PieChart";
import CalendarChart from "./chartcomponents/CalendarChart";
import { useRouter } from "next/navigation";
import { CoinTransactionSummary } from "../types";
import { useDeviceType } from "../hooks/useDeviceType";
import CoinsSpentBoxChart from "./CoinsSpentBoxChart";
import AnalyticsEmptyState from "./AnalyticsEmptyState";

const Charts: React.FC = () => {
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

  const processCalendarDailies = (
    transactions: CoinTransactionSummary[],
  ): [string, number][] => {
    const dailyMap = transactions.reduce(
      (acc: Record<string, number>, txn) => {
        if (txn.type === "Read") {
          const date = txn.timestamp.split("T")[0];
          if (date in acc) {
            acc[date] += 1;
          } else {
            acc[date] = 1;
          }
        }
        return acc;
      },
      {} as Record<string, number>,
    );

    const today = new Date();
    const last30Days = Array.from({ length: 30 }, (_, i) => {
      const day = new Date();
      day.setDate(today.getDate() - i);
      return day.toISOString().split("T")[0];
    }).reverse();

    return last30Days
      .filter((date) => date in dailyMap)
      .map((date) => [date, dailyMap[date]] as [string, number]);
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
    const readingsByDay = Array(7).fill(0);
    const coinsSpentByDay = Array(7).fill(0);

    transactions.forEach((txn) => {
      const day = new Date(txn.timestamp).getDay();
      if (txn.type === "Read") {
        readingsByDay[day] += 1;
      }
      if (Number(txn.amount) < 0) {
        coinsSpentByDay[day] += Math.abs(Number(txn.amount));
      }
    });

    return {
      readingsByDay,
      coinsSpentByDay,
    };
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
    return <div>Loading...</div>;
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
  const { readingsByDay, coinsSpentByDay } = processDayOfWeek(data);
  const calendarDailies = processCalendarDailies(data);

  return (
    <>
      {data.length > 0 ? (
        <>
          {readingsByDay.reduce(
            (sum: number, value: number) => sum + value,
            0,
          ) > 0 && (
            <div className="space-y-6">
              <BarChart
                data={readingsByDay}
                title={
                  isMobile
                    ? "Readings by Day"
                    : "Number of Readings by Day of Week"
                }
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
          )}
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
          {calendarDailies.length > 0 && (
            <div className="space-y-6">
              {isMobile ? (
                <BarChart
                  data={calendarDailies.map((item) => item[1])}
                  title="30 Day Reading Count"
                  categories={calendarDailies.map((item) => item[0])}
                />
              ) : (
                <CalendarChart
                  data={calendarDailies}
                  title="Reading Count by Day"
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
              title="Cloud Coin Balance"
            />
          </div>
          <div className="space-y-6">
            <BarChart
              data={dailiesValues}
              title="Cloud Coins Spent"
              categories={
                isMobile ? dailiesCategories.slice(-30) : dailiesCategories
              }
            />
          </div>
          <div className="space-y-6">
            <BarChart
              data={coinsSpentByDay}
              title="Cloud Coins by Day"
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
        </>
      ) : (
        <AnalyticsEmptyState
          type="readings"
          title="Reading Analytics"
          description="Track your reading patterns, favorite spreads, and daily tarot habits with detailed visualizations."
        />
      )}
    </>
  );
};

export default Charts;
