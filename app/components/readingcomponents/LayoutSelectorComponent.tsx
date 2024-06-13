// app/components/readingcomponents/LayoutSelectorComponent.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Layout } from '../../types';
import LayoutSelectionComponent from './LayoutSelectionComponent';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';
import { useRouter } from 'next/navigation';
import styles from './layoutselectioncomponent.module.css';

interface LayoutSelectorProps {
    onStartReading: (layoutId: number) => void;
}

const LayoutSelectorComponent: React.FC<LayoutSelectorProps> = ({ onStartReading }) => {
  const [layouts, setLayouts] = useState<Layout[]>([]);
  const token = useAuthConfig();
  const router = useRouter();

  useEffect(() => {
    if (!token || token === 'invalid token') return;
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
    fetchLayouts();
  }, [token, router]);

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
