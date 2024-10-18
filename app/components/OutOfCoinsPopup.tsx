// components/OutOfCoinsPopup.tsx
'use client';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { CoinPackage } from '../types';
import { useRouter } from 'next/navigation';

interface OutOfCoinsPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const OutOfCoinsPopup: React.FC<OutOfCoinsPopupProps> = ({ isOpen, onClose }) => {
  const [coinPackages, setCoinPackages] = useState<CoinPackage[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchCoinPackages = async () => {
      if (!isOpen) return;
      try {
        const { data } = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/coinpackages`);
        setCoinPackages(data);
      } catch (error) {
        console.error('Failed to fetch coin packages:', error);
        router.push('/error');
      }
    };

    fetchCoinPackages();
  }, [isOpen, router]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div className="mt-3 text-center">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Not enough Cloud Coins!</h3>
          <div className="mt-2 px-7 py-3">
            <p className="text-sm text-gray-500">You do not have enough Cloud Coins for that. Please select a package to purchase more.</p>
            <ul className="mt-4 space-y-2">
              {coinPackages.map((pkg) => (
                <li key={pkg.coinpackageid} className="list-none">
                  {/* Placeholder for package selection logic */}
                  <button className="text-left w-full px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100">{pkg.description}: {pkg.coincount} coins for {pkg.price}{pkg.discountedprice}</button>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4">
            <button onClick={onClose} className="inline-flex justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutOfCoinsPopup;
