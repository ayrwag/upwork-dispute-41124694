// app/components/NotificationBanner.tsx
'use client';
import React, { useState, useEffect } from 'react';
import styles from './NotificationBanner.module.css';
import { useUserStore } from '../store/userStore';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '@/lib/utils';
import axios from 'axios';
import ExclamationCircleIcon from '../../public/icons/exclamation-circle.svg';
import InformationCircleIcon from '../../public/icons/information-circle.svg';
import StarIcon from '../../public/icons/star.svg';
import Image from 'next/image';

type Notification = {
    id: number;
    criticality: 'critical' | 'info' | 'feature';
    text: string;
};

const NotificationBanner: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [notification, setNotification] = useState<Notification | null>(null);
  const [visible, setVisible] = useState(true);
  const [showIcon, setShowIcon] = useState(false);
  const [showCloseButton, setShowCloseButton] = useState(false);
  const [icon, setIcon] = useState<React.ReactNode | null>(null);
  const user = useUserStore((state) => state.user);
  const token = useAuthConfig();

  useEffect(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!notification) return;
    let icon = null;
    if (notification.criticality === 'critical') {
      icon = <Image src={ExclamationCircleIcon} alt="Critical" className={styles.criticalIcon} />;
    } else if (notification.criticality === 'info') {
      icon = <Image src={InformationCircleIcon} alt="Info" className={styles.infoIcon} />;
    } else if (notification.criticality === 'feature') {
      icon = <Image src={StarIcon} alt="Feature" className={styles.featureIcon} />;
    }
    setIcon(icon);
  }, [notification]);

  useEffect(() => {
    if (isLoading) return;
    if (!user) return;
    const fetchNotification = async () => {
      try {
        const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/notifications${user ? '/user' : ''}`;
        const headers = createAuthHeaders(token);
        // const notification = user ? await axios.get(url, headers) : await axios.get(url);
        // Mocking the API call for testing
        const notification = null;
        /* {
              id: 1,
              criticality: 'feature',
              text: `Welcome Friends & Family<br />to the exclusive preview launch of<br />Atmospheric Arcana!"`
        } as Notification;
        */
        setNotification(notification);
      } catch (error) {
        // Ignore the error
      }
    };
    fetchNotification();
  }, [isLoading, token, user]);

  if (!notification || !visible) return null;

  const handleHide = () => {
    if (user) {
        const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/notifications/${notification.id}`;
        const headers = createAuthHeaders(token);
        axios.post(url, headers);
    }
    setVisible(false);
  };

  return (
    <div className={styles.banner}>
      {showIcon && (
        <div className={styles.iconWrapper}>
          {icon}
        </div>
      )}
      {showCloseButton && (
        <button className={styles.closeButton} onClick={handleHide}>
          &times;
        </button>
      )}
      <div className={styles.animTextFlow}>
        <span>W</span><span>e</span><span>l</span><span>c</span><span>o</span><span>m</span><span>e</span><span> </span>
        <span>F</span><span>r</span><span>i</span><span>e</span><span>n</span><span>d</span><span>s</span><span> </span>
        <span>&</span><span> </span>
        <span>F</span><span>a</span><span>m</span><span>i</span><span>l</span><span>y</span><span> </span>
        <span>t</span><span>o</span><span> </span>
        <span>t</span><span>h</span><span>e</span><span> </span>
        <span>e</span><span>x</span><span>c</span><span>l</span><span>u</span><span>s</span><span>i</span><span>v</span><span>e</span><span> </span>
        <span>p</span><span>r</span><span>e</span><span>v</span><span>i</span><span>e</span><span>w</span><span> </span>
        <span>l</span><span>a</span><span>u</span><span>n</span><span>c</span><span>h</span><span> </span>
        <span>o</span><span>f</span><span> </span>
        <span>A</span><span>t</span><span>m</span><span>o</span><span>s</span><span>p</span><span>h</span><span>e</span><span>r</span><span>i</span><span>c</span><span> </span>
        <span>A</span><span>r</span><span>c</span><span>a</span><span>n</span><span>a</span><span>!</span>
      </div>
    </div>
  );
};

export default NotificationBanner;
