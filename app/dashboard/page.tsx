'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { Dashboard } from '../types/dashboard';
import TopStatusBar from '../components/TopStatusBar';
import { useUserStore } from '../store/userStore';

export default function DashboardPage() {
  const [dashboard, setDashboardData] = useState<Dashboard | null>(null);
  const user = useUserStore((state) => state.user);

  const isMostRecentReadingToday = () => {
    if (dashboard?.readings && dashboard.readings?.length > 0) {
      const mostRecentReading = dashboard.readings[0];
      const today = new Date();
      const mostRecentDate = new Date(mostRecentReading.timestamputc);

      return (
        mostRecentDate.getDate() === today.getDate() &&
        mostRecentDate.getMonth() === today.getMonth() &&
        mostRecentDate.getFullYear() === today.getFullYear()
      );
    }
    return false;
  };

  useEffect(() => {
    console.log('Dashboard User:', user);

    const token = user?.token;
    if (!token) {
      console.error('No token provided (DP)');
      return;
    }

    const authConfig = {
      headers: {
        Authorization: `Bearer ${token}`, // Use the token in the Authorization header
      },
    };

    const fetchDashboard = async () => {
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(endDate.getDate() - 7);

      const formatDate = (date: Date) => date.toISOString().split('T')[0];

      try {
        const dashboardResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/dashboard/${user!.userId}/between/${formatDate(startDate)}/${formatDate(endDate)}`,
          authConfig
        );
        setDashboardData(dashboardResponse.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    if (user) {
      fetchDashboard();
    }
  }, [user]);

  return (
    <div className="container mx-auto my-6 p-4 bg-white shadow rounded-lg">
      <TopStatusBar userName="User Name" membershipType="Monthly" memberSince='6/1/2023' subscriptionExpiry="3/2/2014" onLogoutClick={() => {}} />
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Dashboard</h1>
      {dashboard && (
        <>
          <div className="text-lg mb-4 font-semibold text-gray-700">
            <p>Welcome, <span className="text-blue-600">{dashboard.user.firstname}</span>!</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gray-100 p-4 rounded-lg">
              <h2 className="text-xl font-semibold mb-2 text-gray-700">Membership Details</h2>
              <p><strong>Membership ID:</strong> {dashboard.membership.membershipid}</p>
              <p><strong>Membership Type:</strong> {dashboard.membership.membershiptype}</p>
              <p><strong>End Date:</strong> {new Date(dashboard.membership.enddateutc).toLocaleDateString()}</p>
            </div>
            <div className="bg-gray-100 p-4 rounded-lg">
              <h2 className="text-xl font-semibold mb-2 text-gray-700">Referral Details</h2>
              <p><strong>Referral Code:</strong> {dashboard.referral.referralcode}</p>
              <p><strong>Referred Accounts Count:</strong> {dashboard.referral.referredaccountscount}</p>
            </div>
          </div>
          <div className="mt-4 bg-gray-100 p-4 rounded-lg">
            <h2 className="text-xl font-semibold mb-2 text-gray-700">Last Login</h2>
            <p>{new Date(dashboard.loginHistory.lastLogin).toLocaleDateString()}</p>
          </div>
          {dashboard.preferences && (
            <div className="mt-4 bg-gray-100 p-4 rounded-lg">
              <h2 className="text-xl font-semibold mb-2 text-gray-700">Your Preferences</h2>
              <p><strong>Settings:</strong> {JSON.stringify(dashboard.preferences.settings)}</p>
            </div>
          )}
          <div className="mt-4 bg-gray-100 p-4 rounded-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-700">Recent Readings</h2>
              <Link href={isMostRecentReadingToday() ? '#' : '/newreading'} passHref>
                <button
                  className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ${isMostRecentReadingToday() ? 'opacity-50 cursor-not-allowed' : ''}`}
                  disabled={isMostRecentReadingToday()}
                >
                  Create New Reading
                </button>
              </Link>
            </div>

            {dashboard.readings && dashboard.readings.length > 0 ? (
              dashboard.readings.map((reading, index) => (
                <div key={index} className="mb-2">
                  <p><strong>Reading ID:</strong> {reading.readingid}</p>
                  <p><strong>Timestamp:</strong> {new Date(reading.timestamputc).toLocaleString()}</p>
                  <p><strong>Status:</strong> {reading.status}</p>
                  <p><strong>Type:</strong> {reading.readingtype}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-600">No readings found.</p>
            )}
          </div>
          {dashboard.moods.length > 0 && (
            <div className="mt-4 bg-gray-100 p-4 rounded-lg">
              <h2 className="text-xl font-semibold mb-2 text-gray-700">Mood History</h2>
              {dashboard.moods.map((mood, index) => (
                <div key={index} className="mb-2">
                  <p><strong>Mood ID:</strong> {mood.moodid}</p>
                  <p><strong>Date:</strong> {new Date(mood.dateutc).toLocaleDateString()}</p>
                  <p><strong>Mood:</strong> {mood.moodvalue}</p>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
  
}
