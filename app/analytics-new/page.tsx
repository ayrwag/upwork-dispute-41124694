// app/analytics/page.tsx
"use client";
import React, { useState, useEffect } from "react";
import withAuth from "../hooks/withAuth";
import { useRouter } from "next/navigation";
import ReadingChartsComponentNew from "../components/ReadingChartsComponentNew";
import CardChartsComponentNew from "../components/CardChartsComponentNew";
import CloudCoinAnalyticsComponentNew from "../components/CloudCoinAnalyticsComponentNew";
import styles from "../components/AALayoutNew.module.css";
import pageStyles from "./page.module.css";
import { useUserStore } from "../store/userStore";
import { useSessionManagement } from "../hooks/useSessionManagement";
import { useAuthConfig } from "../hooks/useAuthConfig";
import Spinner from "../components/Spinner";
import CustomButton from "../components/CustomButton";
import AALayoutNew from "../components/AALayoutNew";
import { BreadcrumbComponentNew } from "../components/BreadcrumbComponentNew";

const AnalyticsPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasData, setHasData] = useState<boolean>(false);
  const router = useRouter();
  const user = useUserStore((state) => state.user);
  const token = useAuthConfig();
  const firstName = user?.firstName || undefined;

  const checkTokenAndLogout = useUserStore(
    (state) => state.checkTokenAndLogout,
  );

  useSessionManagement(checkTokenAndLogout);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Check if user has any analytics data
  useEffect(() => {
    if (!user || isLoading || !token || token === "invalid token") return;

    const checkForData = async () => {
      try {
        // Check for card data
        const cardResponse = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/stats/card/${user.userId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          },
        );

        if (cardResponse.ok) {
          const cardData = await cardResponse.json();
          if (cardData && cardData.length > 0) {
            setHasData(true);
            return;
          }
        }

        // Check for reading data
        const readingResponse = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/cointransactions/user/${user.userId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          },
        );

        if (readingResponse.ok) {
          const readingData = await readingResponse.json();
          if (readingData && readingData.length > 0) {
            setHasData(true);
            return;
          }
        }

        setHasData(false);
      } catch (error) {
        console.error("Error checking for analytics data:", error);
        setHasData(false);
      }
    };

    checkForData();
  }, [user, isLoading, token]);

  return (
    <AALayoutNew>
      <BreadcrumbComponentNew location="Analytics-New" />
      <div className={styles.contentContainer}>
        <CustomButton type="close" onClick={() => router.push("/myjourney")}>
          Close
        </CustomButton>
      </div>

      <div>
        <h1 className="mb-2 ml-5 font-playfair text-3xl font-bold text-gray-800">
          Analytics
        </h1>
        <p className="ml-5 text-gray-600">
          {!hasData
            ? "Reading analytics will be available starting after your first reading."
            : "Discover insights about your tarot journey and reading patterns"}
        </p>
      </div>

      {isLoading ? (
        <div className="flex min-h-96 w-full items-center justify-center rounded-[18px] bg-[#f4faff] shadow-analytics">
          <Spinner />
        </div>
      ) : (
        <div className={`${pageStyles.analyticsContainer} space-y-8`}>
          <div className="rounded-[18px] bg-[#f4faff] p-6 shadow-analytics">
            <h2 className="mb-4 text-xl font-semibold text-gray-800">
              Card Insights
            </h2>
            <div
              className={`${pageStyles.blurContent} ${!hasData ? pageStyles.blurred : ""}`}
            >
              <CardChartsComponentNew />
            </div>
          </div>

          <div
            className={`${pageStyles.blurContent} ${!hasData ? pageStyles.blurred : ""} relative rounded-[18px] bg-[#f4faff] p-6 shadow-analytics`}
          >
            <h2 className="mb-4 text-xl font-semibold text-gray-800">
              Reading Patterns
            </h2>
            <ReadingChartsComponentNew />
            {!hasData && (
              <div className="absolute inset-0 z-20 flex items-center justify-center rounded-[18px] bg-white bg-opacity-95">
                <div className="text-center">
                  <div className="mb-2 text-4xl">📊</div>
                  <div className="mb-1 text-lg font-semibold text-gray-700">
                    No Reading Data
                  </div>
                  <div className="text-sm text-gray-500">
                    Complete your first reading to see patterns here
                  </div>
                </div>
              </div>
            )}
          </div>

          {hasData && (
            <div className="rounded-[18px] bg-[#f4faff] p-6 shadow-analytics">
              <h2 className="mb-4 text-xl font-semibold text-gray-800">
                Cloud Coin Analytics
              </h2>
              <CloudCoinAnalyticsComponentNew />
            </div>
          )}

          {/* Blur overlay - only show when no data */}
          {!hasData && <div className={pageStyles.blurOverlay}></div>}

          {/* Upgrade prompt - only show when no data */}
          {!hasData && (
            <div className={pageStyles.upgradePrompt}>
              <div className="my-2 text-4xl">📊</div>
              <h3>Unlock Full Analytics</h3>
              <p>
                Complete your first reading to see detailed insights about your
                tarot journey
              </p>
              <button
                className={pageStyles.upgradeButton}
                onClick={() => router.push("/reading")}
              >
                Start Your First Reading
              </button>
            </div>
          )}
        </div>
      )}
    </AALayoutNew>
  );
};

export default withAuth(AnalyticsPage);
