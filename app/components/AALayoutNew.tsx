// app/components/AALayout.tsx
import React, { ReactNode } from "react";
import TopStatusBarNew from "./TopStatusBarNew";
import FooterNew from "./FooterNew";
import BackgroundClouds from "./BackgroundClouds";

interface AALayoutProps {
  children: ReactNode;
}

const AALayoutNew: React.FC<AALayoutProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen overflow-y-auto overflow-x-hidden bg-blue-gradient">
      <BackgroundClouds />
      <TopStatusBarNew />
      <div className="relative mx-auto my-0 flex min-h-screen max-w-4xl flex-col items-stretch">
        <div className="h-24" />
        <main className="flex flex-col gap-8 bg-[#BFD8F9] px-8 py-8">
          {/* {children} */}
          <h1 className="font-playfair text-3xl font-bold">Analytics</h1>
          <div className="min-h-96 w-full rounded-[18px] bg-[#f4faff] shadow-analytics"></div>
          <div className="min-h-96 w-full rounded-[18px] bg-[#f4faff] shadow-analytics"></div>
          <div className="min-h-96 w-full rounded-[18px] bg-[#f4faff] shadow-analytics"></div>
        </main>
      </div>
      <FooterNew />
    </div>
  );
};

export default AALayoutNew;
