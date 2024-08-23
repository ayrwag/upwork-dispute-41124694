// app/components/readingcomponents/LayoutSelectorComponent.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Layout } from '../../types';
import LayoutSelectionComponent from './LayoutSelectionComponent';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';
import { useRouter } from 'next/navigation';
import styles from './layoutselectioncomponent.module.css';
import { useUserStore } from '../../store/userStore';

interface LayoutSelectorProps {
    onStartReading: (layoutId: number) => void;
}

const LayoutSelectorComponent: React.FC<LayoutSelectorProps> = ({ onStartReading }) => {
  const [layouts, setLayouts] = useState<Layout[]>([]);
  const token = useAuthConfig();
  const router = useRouter();
  const user = useUserStore((state) => state.user);

  useEffect(() => {
    const fetchLayouts = async () => {
      try {
        const headers = createAuthHeaders(token);
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts`, headers);
        const data: Layout[] = response.data;
        setLayouts(data.filter(layout => !layout.isdeleted));
      } catch (error) {
        console.error('Failed to fetch layouts', error);
        router.push('/error');
      }
    };
    const fetchSampleLayouts = async () => {
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts/sample`);
        const data: Layout[] = response.data;
        setLayouts(data);
      } catch (error) {
        console.error('Failed to fetch sample layouts', error);
      }
    }
    if (user) {
      if (!token || token === 'invalid token') return;
      fetchLayouts();
    } else {
      fetchSampleLayouts();
    }
  }, [token, router, user]);

  return (
    <div className={styles.layoutSelector}>
      {layouts.map((layout) => (
        <LayoutSelectionComponent
          key={layout.layoutid}
          layout={layout}
          onStartReading={() => onStartReading(layout.layoutid)}
        />
      ))}
    </div>
  );
};

export default LayoutSelectorComponent;
