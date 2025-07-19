'use client';
import React from "react";
import styles from './AALayout.module.css'
import Link from 'next/link';
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
    BreadcrumbEllipsis
} from "@/components/ui/breadcrumb";
import { useDeviceType } from "../hooks/useDeviceType";

interface BreadcrumbComponentProps {
    location: string;
}

export const BreadcrumbComponent: React.FC<BreadcrumbComponentProps> = ({ location }) => {
    const deviceType = useDeviceType();

    if (deviceType === 'mobile') {
        return null;
    }

    return (
        <div className={styles.breadcrumb}>
        <Breadcrumb>
            <BreadcrumbList className={styles.breadcrumbList}>
                <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                        <Link href="/">Home</Link>
                    </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                {(location === 'Reading History' || location === 'Reading Detail') && (
                    <>
                        <BreadcrumbItem>
                            <BreadcrumbEllipsis />
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        {location === 'Reading Detail' && (
                            <>
                                <BreadcrumbItem>
                                    <BreadcrumbLink asChild>
                                        <Link href="/reading">Reading History</Link>
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                                <BreadcrumbSeparator />
                            </>
                        )}
                    </>
                )}
                {(location === 'Analytics' || location === 'Analytics-New' || location === 'Get Coins' || location === 'Transaction History') && (
                    <>
                        <BreadcrumbItem>
                            <BreadcrumbLink asChild>
                                <Link href="/myjourney">My Tarot Journey</Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                    </>
                )}
                {(location === 'Reading Display') && (
                    <>
                        <BreadcrumbItem>
                            <BreadcrumbLink asChild>
                                <Link href="/market">Marketplace</Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                    </>
                )}
                {(location === 'Horoscope') && (
                    <>
                        <BreadcrumbItem>
                            <BreadcrumbLink asChild>
                                <Link href="/fun">Fun</Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                    </>
                )}
                <BreadcrumbItem>
                    <BreadcrumbPage><span className={styles.breadcrumbLastItem}>{location}</span></BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>
        </div>
    );
}
