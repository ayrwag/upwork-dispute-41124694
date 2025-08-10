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
    <div className="relative min-h-screen overflow-y-auto overflow-x-hidden bg-blue-gradient w-full">
      <TopStatusBarNew />
      <BackgroundClouds />
      {/* Side Menu - at same level as TopStatusBar and Footer */}
      <div className="fixed z-20 w-[15%] flex flex-col left-0 top-[6.2rem] pt-6 px-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Navigation</h3>
              <nav className="space-y-3">
                <a
                  href="/"
                  className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200"
                >
                  🏠 Home
                </a>
                <a
                  href="/reading"
                  className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200"
                >
                  🃏 Tarot Readings
                </a>
                <a
                  href="/horoscope"
                  className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200"
                >
                  🔮 Horoscope
                </a>
                <a
                  href="/natalchart"
                  className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200"
                >
                  ♈️ Natal Chart
                </a>
                <a
                  href="/community"
                  className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200"
                >
                  👥 Community
                </a>
                <a
                  href="/games"
                  className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200"
                >
                  🎲 Games
                </a>
                <a
                  href="/help"
                  className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200"
                >
                  🙋‍♀️ Help & FAQ
                </a>
              </nav>
      </div>
      <aside className="absolute z-10 top-[6.2rem] left-0 w-[15%] h-[calc(100%-6.2rem-10rem)] flex flex-col">
        <div className="rounded-lg bg-white/20 backdrop-blur-sm shadow-lg  pt-6 px-6 h-full border border-blue-200/50">
        </div>
      </aside>
      <div className="w-full flex justify-between">


        <div className="w-[15%]"/>

        <div className="w-[70%]">

        {/* Main Content - back to original structure */}
        <div className="relative w-full my-0 flex min-h-screen flex-col items-stretch ">
          <div className="h-[6.2rem]" />
            <main className="flex min-h-screen flex-col gap-8 bg-[#BFD8F9]/35 px-16 py-8 rounded-lg border-y border-r border-blue-200/50">
              {children}
            </main>
          </div>
        </div>
        <div className="w-[15%] right-0"/>
      </div>
      <FooterNew />

      
    </div>
  );
};

export default AALayoutNew;
