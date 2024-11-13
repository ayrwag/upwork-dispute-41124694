// app/components/MembershipHistoryComponent.tsx
'use client';
import React, { useState, useCallback } from 'react';
import { useUserStore } from '../store/userStore';
import styles from './Membership.module.css';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { format } from 'date-fns';
import { PlayIcon } from '@heroicons/react/24/solid';
import MembershipModal from '../components/MembershipModal';
import { Membership } from '../types';
import { useDeviceType } from '../hooks/useDeviceType';

const formatDateRange = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    return `${format(startDate, 'MM/yyyy')} - ${format(endDate, 'MM/yyyy')}`;
};

const MembershipHistory: React.FC = () => {
    const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
    const user = useUserStore((state) => state.user);
    const memberships = useUserStore((state) => state.memberships);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [selectedMembership, setSelectedMembership] = useState<Membership | null>(null);
    const deviceType = useDeviceType();
    const isMobile = deviceType === 'mobile';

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
                <h2 className={styles.headerTitle}>Membership History</h2>
            </div>
            <main className={styles.mainContent}>
                {isMobile ? (
                    <div className={styles.tableContainer}>
                        <div className={styles.membershipTable}>
                            {sortedMemberships.map((membership) => (
                                <div
                                    key={membership.membershipid}
                                    className={styles.membershipCard}
                                    onClick={() => handleRowClick(membership)}
                                >
                                    <PlayIcon className={styles.membershipIcon} />
                                    <div className={styles.membershipDetails}>
                                        <div className={styles.membershipDetail}>
                                            {membership.MembershipType.name}
                                        </div>
                                        <div className={styles.membershipDateRange}>
                                            {formatDateRange(membership.startdateutc, membership.enddateutc)}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className={styles.tableContainer}>
                        <table className={styles.membershipTable}>
                            <thead>
                                <tr className={styles.tableHeaderRow}>
                                    <th className={styles.tableHeaderCell}>Membership Type</th>
                                    <th className={styles.tableHeaderCell}>Start Date</th>
                                    <th className={styles.tableHeaderCell}>End Date</th>
                                    <th className={styles.tableHeaderCell}>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sortedMemberships.map((membership, index) => (
                                    <tr
                                        key={membership.membershipid}
                                        className={`${styles.tableDataRow} ${index % 2 === 0 ? styles.alternatingBackgroundLight : styles.alternatingBackgroundDark}`}
                                        onClick={() => handleRowClick(membership)}
                                    >
                                        <td className={styles.tableDataCell}>
                                            <PlayIcon className={styles.membershipIcon} />
                                            {membership.MembershipType.name}
                                        </td>
                                        <td className={styles.tableDataCell}>
                                            {format(new Date(membership.startdateutc), 'MM-dd-yyyy hh:mm a')}
                                        </td>
                                        <td className={styles.tableDataCell}>
                                            {format(new Date(membership.enddateutc), 'MM-dd-yyyy hh:mm a')}
                                        </td>
                                        <td className={styles.tableDataCell}>
                                            {membership.status}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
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
