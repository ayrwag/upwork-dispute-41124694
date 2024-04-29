'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Marketplace from '../../public/marketplace.png';
import Profile from '../../public/profile.png';
import Logo from '../../public/logo.png';

/* 
Top Status Bar:
--------------------------------------------------------------------------------
| AA | Welcome, [User's Name]                                        |mktp|prof|
|logo| Member since [2014]     [Monthly] membership expires 3/2/2014 |icon|icon|
--------------------------------------------------------------------------------
*/

interface TopStatusBarProps {
  userName: string;
  memberSince: string;
  membershipType: string;
  subscriptionExpiry?: string | null;
  onLogoutClick: () => void;
}

const TopStatusBar: React.FC<TopStatusBarProps> = ({ userName, membershipType, subscriptionExpiry, onLogoutClick }) => {
    const [isDropdownVisible, setIsDropdownVisible] = useState(false);

    const handleProfileClick = () => {
        setIsDropdownVisible(!isDropdownVisible);
    };

    const handleLogout = () => {
        setIsDropdownVisible(false);
        onLogoutClick();
    }
      
    return (
        <div className="bg-blue-500 text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
                <div className="top-status-bar">
                    <div className="top-status-bar">
                        <Image
                            src={Logo}
                            alt="Atmospheric Arcana Logo"
                            width={150}
                            height={150}
                        />
                        <Image 
                            src={Marketplace}
                            alt="Marketplace" 
                            width={150}
                            height={150}
                        />
                    </div>
                </div>
            </div>
            <p className="mr-4">Welcome, {userName}</p>
            <p className="mr-4">{membershipType}</p>
            {subscriptionExpiry && <p>Subscription Expiry: {subscriptionExpiry}</p>}
            <div className="flex items-center space-x-4 cursor-pointer">
                <Image
                    src={Profile}
                    alt="User Profile Image"
                    className="rounded-full"
                    width={150}
                    height={150}
                    onClick={handleProfileClick}
                />
                {isDropdownVisible && (
                <div className="dropdown-menu absolute right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-md">
                    <ul className="p-2">
                    <li className="hover:bg-gray-200 py-1 px-2 cursor-pointer">My Profile</li>
                    <li className="hover:bg-gray-200 py-1 px-2 cursor-pointer">My Account</li>
                    <li className="hover:bg-gray-200 py-1 px-2 cursor-pointer">Help & Support</li>
                    <li className="hover:bg-gray-200 py-1 px-2 cursor-pointer">Options</li>
                    <li className="hover:bg-gray-200 py-1 px-2 cursor-pointer" onClick={handleLogout}>Logout</li>
                    </ul>
                </div>
                )}
            </div>
        </div>
    );
};

export default TopStatusBar;
