'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { useUserStore } from '../store/userStore';
import styles from './Membership.module.css';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { format, isWithinInterval, subDays } from 'date-fns';
import { PlayIcon } from '@heroicons/react/24/solid';
import MembershipModal from '../components/MembershipModal';
import { Membership } from '../types';
// TODO add accordion

const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    if (isWithinInterval(date, { start: subDays(now, 5), end: now })) {
      return format(date, 'EEEE');
    }
    return format(date, 'MM-dd-yyyy hh:mm a');
  };
  
const MembershipHistory: React.FC = () => {
    const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
    const user = useUserStore((state) => state.user);
    const memberships = useUserStore((state) => state.memberships);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [selectedMembership, setSelectedMembership] = useState<Membership | null>(null);

    useSessionManagement(checkTokenAndLogout);

    const handleRowClick = useCallback((membership: Membership) => {
        setSelectedMembership(membership);
        setIsModalOpen(true);
      }, []);
    
    const closeModal = useCallback(() => {
        setIsModalOpen(false);
        setSelectedMembership(null);
    }, []);
    
    if (!user || !memberships || memberships.length === 0) return null;

    const sortedMemberships = [...memberships].sort((a, b) => {
        return new Date(b.startdateutc).getTime() - new Date(a.startdateutc).getTime();
    });

    return (
        <div className={styles.contentContainer}>
            <div className={styles.content}>
                <h2 className={styles.h2}>Membership History</h2>
            </div>
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className={styles.bottomSpace}>
                    <table className="min-w-full leading-normal bg-opacity-20">
                        <thead>
                            <tr className="text-left">
                                <th>Membership Type</th>
                                <th>Start Date</th>
                                <th>End Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedMemberships.map((membership, index) => (
                                <tr key={membership.membershipid}
                                    className={`cursor-pointer bg-opacity-60 hover:bg-purple-200 ${index % 6 < 3 ? 'bg-white' : 'bg-gray-100'}`}
                                    onClick={() => handleRowClick(membership)}>
                                    <td>
                                        <PlayIcon className="inline-block h-5 w-5 text-blue-500" /> {membership.MembershipType.name}
                                    </td>
                                    <td title={format(new Date(membership.startdateutc), 'MM-dd-yyyy hh:mm a')}>
                                        {formatDate(membership.startdateutc)}
                                    </td>
                                    <td>{formatDate(membership.enddateutc)}</td>
                                    <td>{membership.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {isModalOpen && selectedMembership && (
                    <MembershipModal
                        membership={selectedMembership}
                        closeModal={closeModal}
                    />
                )}
            </main>
        </div>
    );
};

export default MembershipHistory;
