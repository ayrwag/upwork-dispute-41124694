// app/analytics/page.tsx
"use client";
import React, { useState, useEffect } from "react";
import withAuth from "../hooks/withAuth";
import { useRouter } from "next/navigation";
import ReadingChartsComponent from "../components/ReadingChartsComponent";
import CardChartsComponent from "../components/CardChartsComponent";
import CloudCoinAnalyticsComponent from "../components/CloudCoinAnalyticsComponent";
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

      <h1 className="font-playfair text-3xl font-bold">Analytics</h1>

      {isLoading ? (
        <div className="flex min-h-96 w-full items-center justify-center rounded-[18px] bg-[#f4faff] shadow-analytics">
          <Spinner />
        </div>
      ) : (
        <>
          <div className="min-h-96 w-full rounded-[18px] bg-[#f4faff] p-6 shadow-analytics">
            <CardChartsComponent />
          </div>
          <div className="min-h-96 w-full rounded-[18px] bg-[#f4faff] p-6 shadow-analytics">
            <ReadingChartsComponent />
          </div>
          <div className="min-h-96 w-full rounded-[18px] bg-[#f4faff] p-6 shadow-analytics">
            <CloudCoinAnalyticsComponent />
          </div>
        </>
      )}
    </AALayoutNew>
  );
};

export default withAuth(AnalyticsPage);
