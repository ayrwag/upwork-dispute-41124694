// app/newreading/history/page.tsx
'use client';
import React from 'react';
import withAuth from '../hooks/withAuth';
import { useRouter } from 'next/navigation';
import { useTheme } from "next-themes";
import DarkModeImage from "../components/DarkModeImage";
import CoinImages from '../components/purchasecomponents/CoinImages';
import Image from 'next/image';
import AALayout from '../components/AALayout';
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';

const MyJourneyPage: React.FC = () => {
    const router = useRouter();
    const { theme } = useTheme();
    const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);

    useSessionManagement(checkTokenAndLogout);

    return (
        <AALayout>
        <div className="min-h-screen flex flex-col relative">
            <DarkModeImage
                src="/journeybackground.png"
                alt="Background"
                theme={theme}
                layout="fill"
                style={{
                    zIndex: -11,
                    objectFit: 'cover'
                }}
            />
            <div className="text-center py-6 shadow-md z-20">
                <h1 className="text-4xl font-bold">My Atmospheric Journey</h1>
            </div>
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col items-center justify-center">
                <div className="bg-white bg-opacity-65 p-8 rounded-lg shadow-md text-center max-w-md w-full">
                    <a href="/reading" className="block my-8 text-lg font-bold text-gray-800 hover:text-blue-600">
                        <div className="flex items-center justify-left">
                            <Image src="/icons/reading.png" alt="Reading Icon" width={63} height={68} className="mr-2" />
                            <span>My Readings</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-2">
                            Access your Tarot Reading history to review past readings and insights.
                        </p>
                    </a>
                    <a href="/analytics" className="block my-6 text-lg font-bold text-gray-800 hover:text-blue-600">
                        <div className="flex items-center justify-left">
                            <Image src="/icons/analytics.png" alt="Analytics Icon" width={63} height={68} className="mr-2" />
                            <span className="ml-2">My Analytics</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-2">
                            See charts and graphs about your journey with Atmospheric Arcana.
                        </p>
                    </a>
                    <a href="/getcoins" className="block my-6 text-lg font-bold text-gray-800 hover:text-blue-600">
                        <div className="flex items-center justify-left">
                            <CoinImages coinCount={1} minCoinCount={1} maxCoinCount={2} />
                            <span className="ml-2">Get Coins</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-2">
                            Purchase additional Cloud Coins to use for readings and other features.
                        </p>
                    </a>
                    <a href="/transactions" className="block my-6 text-lg font-bold text-gray-800 hover:text-blue-600">
                        <div className="flex items-center justify-left">
                            <CoinImages coinCount={1} minCoinCount={1} maxCoinCount={2} />
                            <span className="ml-2">My Cloud Coin Transactions</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-2">
                            View your Cloud Coin transaction history and keep track of your purchases and spending.
                        </p>
                    </a>
                </div>
            </main>
            <button type='submit' className='fixed bottom-4 right-4 btn btn-secondary' onClick={() => router.push('/')}>
                Close
            </button>
        </div>
        </AALayout>
    );
};

export default withAuth(MyJourneyPage);
