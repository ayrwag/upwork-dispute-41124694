// components/SavingNotification.tsx
'use client';
import React, { useEffect, useState } from 'react';
import styles from './SavingNotification.module.css';

interface NotificationProps {
  status: 'saving' | 'saved';
}

const SavingNotification: React.FC<NotificationProps> = ({ status }) => {
  const [visible, setVisible] = useState<boolean>(true);

  useEffect(() => {
    if (status === 'saved') {
      const hideTimeout = setTimeout(() => setVisible(false), 3000);
      return () => clearTimeout(hideTimeout);
    }
  }, [status]);

  if (!visible) return null;

  return (
    <div className={`${styles.notification} ${status === 'saving' ? styles.saving : styles.saved}`}>
      {status === 'saving' ? 'Saving...' : 'Saved'}
    </div>
  );
};

export default SavingNotification;
