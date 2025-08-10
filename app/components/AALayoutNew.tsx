// app/components/AALayoutNew.tsx
import React, { ReactNode } from "react";
import TopStatusBarNew from "./TopStatusBarNew";
import FooterNew from "./FooterNew";
import BackgroundClouds from "./BackgroundClouds";
import DailyQuickActions from "./DailyQuickActions";

interface AALayoutProps {
  children: ReactNode;
}

const AALayoutNew: React.FC<AALayoutProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen overflow-y-auto overflow-x-hidden bg-blue-gradient w-full">
      <TopStatusBarNew />
      <div className="w-full h-[6.2rem] bg-gradient-to-b from-white/10 to-white/20"></div>
      <BackgroundClouds />
      {/* Side Menu - at same level as TopStatusBar and Footer */}
      <div className="fixed z-20 w-[15%] flex flex-col left-0 top-[6.2rem] pt-6 px-6">
              <h3 className="text-lg font-semibold text-[var(--primary-color)] mb-4">Navigation</h3>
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
        <div className=" bg-white/10 backdrop-blur-sm shadow-lg  pt-6 px-6 h-full border-r border-blue-200/50">
        </div>
      </aside>
      <div className="w-full flex justify-between">


        <div className="w-[15%]"/>

        <div className="w-[70%]">

        {/* Main Content - back to original structure */}
        <div className="relative w-full my-0 flex min-h-screen flex-col items-stretch ">
            <main className="flex min-h-screen flex-col gap-8 bg-[#BFD8F9]/50 px-16 py-8 rounded-br-lg border-r rounded-bl-lg border-blue-200/50">
              {children}
            </main>
          </div>
        </div>
        
        {/* Right Sidebar */}
        <div className="w-[15%] right-0">
          <div className="relative z-20 w-full flex flex-col right-0">
            <DailyQuickActions />
          </div>
        </div>
      </div>
             <div className="relative">
        <div className="bg-gradient-to-b from-black/0 to-[rgb(25,69,151,0.4)] h-40 bottom-0 absolute w-full"/>
        <div className="relative z-10">
          <FooterNew />
        </div>
        </div>

      
    </div>
  );
};

export default AALayoutNew;
