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
    return; // Temporarily disable the notification banner
    const fetchNotification = async () => {
      try {
        const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/notifications${user ? '/user' : ''}`;
        const headers = createAuthHeaders(token);
        // const notification = user ? await axios.get(url, headers) : await axios.get(url);
        // Mocking the API call for testing
        const notification = {
              id: 1,
              criticality: 'feature',
              text: 'This is a test notification, but what if I were to have a notification that ran long?<br />What would this look like then?',
        } as Notification;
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
    <div className={`${styles.banner} ${!visible ? styles.hidden : ''}`}>
      <div className={styles.iconWrapper}>
        {icon}
      </div>
      <div className={styles.message} dangerouslySetInnerHTML={{ __html: notification.text }} />
      <button className={styles.closeButton} onClick={handleHide}>
        &times;
      </button>
    </div>
  
  );
};

export default NotificationBanner;
