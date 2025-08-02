// app/analytics/page.tsx
"use client";
import React, { useState, useEffect } from "react";
import withAuth from "../hooks/withAuth";
import { useRouter } from "next/navigation";
import ReadingChartsComponentNew from "../components/ReadingChartsComponentNew";
import CardChartsComponentNew from "../components/CardChartsComponentNew";
import CloudCoinAnalyticsComponentNew from "../components/CloudCoinAnalyticsComponentNew";
import styles from "../components/AALayoutNew.module.css";
import { useUserStore } from "../store/userStore";
import { useSessionManagement } from "../hooks/useSessionManagement";
import { BreadcrumbComponent } from "../components/BreadcrumbComponent";
import Spinner from "../components/Spinner";
import CustomButton from "../components/CustomButton";
import AALayoutNew from "../components/AALayoutNew";

const AnalyticsPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();
  const user = useUserStore((state) => state.user);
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

  return (
    <AALayoutNew>
      <BreadcrumbComponent location="Analytics-New" />
      <div className={styles.contentContainer}>
        <CustomButton type="close" onClick={() => router.push("/myjourney")}>
          Close
        </CustomButton>
      </div>

      <div className="mb-8">
        <h1 className="mb-2 font-playfair text-3xl font-bold text-gray-800">
          Analytics
        </h1>
        <p className="text-gray-600">
          Discover insights about your tarot journey and reading patterns
        </p>
      </div>

      {isLoading ? (
        <div className="flex min-h-96 w-full items-center justify-center rounded-[18px] bg-[#f4faff] shadow-analytics">
          <Spinner />
        </div>
      ) : (
        <div className="space-y-8">
          <div className="rounded-[18px] bg-[#f4faff] p-6 shadow-analytics">
            <h2 className="mb-4 text-xl font-semibold text-gray-800">
              Card Insights
            </h2>
            <CardChartsComponentNew />
          </div>

          <div className="rounded-[18px] bg-[#f4faff] p-6 shadow-analytics">
            <h2 className="mb-4 text-xl font-semibold text-gray-800">
              Reading Patterns
            </h2>
            <ReadingChartsComponentNew />
          </div>

          <div className="rounded-[18px] bg-[#f4faff] p-6 shadow-analytics">
            <h2 className="mb-4 text-xl font-semibold text-gray-800">
              Cloud Coin Analytics
            </h2>
            <CloudCoinAnalyticsComponentNew />
          </div>
        </div>
      )}
    </AALayoutNew>
  );
};

export default withAuth(AnalyticsPage);
