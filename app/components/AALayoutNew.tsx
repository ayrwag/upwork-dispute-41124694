// app/components/AALayoutNew.tsx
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
        <main className="flex min-h-screen flex-col gap-8 bg-[#BFD8F9] px-16 py-8">
          {children}
        </main>
      </div>
      <FooterNew />
    </div>
  );
};

export default AALayoutNew;
