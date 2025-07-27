// app/components/AALayout.tsx
import React, { ReactNode } from "react";
import TopStatusBarNew from "./TopStatusBarNew";
import Footer from "./Footer";
import BackgroundClouds from "./BackgroundClouds";

interface AALayoutProps {
  children: ReactNode;
}

const AALayoutNew: React.FC<AALayoutProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen overflow-y-auto overflow-x-hidden bg-blue-gradient">
      <BackgroundClouds />
      <TopStatusBarNew />
      <div className="relative mx-auto my-0 flex min-h-screen max-w-4xl flex-col items-stretch bg-[#375A99] py-6">
        <div className="h-24" />
        <main className="flex flex-col gap-8 bg-[#BFD8F9] px-8 py-8">
          {/* {children} */}
          <h1 className="font-playfair text-3xl font-bold">Analytics</h1>
          <div className="min-h-96 w-full rounded-[18px] bg-[#f4faff] shadow-analytics"></div>
          <div className="min-h-96 w-full rounded-[18px] bg-[#f4faff] shadow-analytics"></div>
          <div className="min-h-96 w-full rounded-[18px] bg-[#f4faff] shadow-analytics"></div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default AALayoutNew;
