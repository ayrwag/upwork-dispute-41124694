// app/components/readingcomponents/LayoutSelectorComponent.tsx
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Layout } from '../../types';
import LayoutSelectionComponent from './LayoutSelectionComponent';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';
import { useRouter } from 'next/navigation';
import styles from './layoutselectioncomponent.module.css';

interface LayoutSelectorProps {
  onLayoutSelect: (layoutId: number) => void;
}

const LayoutSelectorComponent: React.FC<LayoutSelectorProps> = ({ onLayoutSelect }) => {
  const [layouts, setLayouts] = useState<Layout[]>([]);
  const [selectedLayoutId, setSelectedLayoutId] = useState<number | null>(null);
  const currentIndexRef = useRef(0);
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

  const handleLayoutSelect = (layoutId: number) => {
    setSelectedLayoutId(layoutId);
    onLayoutSelect(layoutId);
  };

  // TODO Reconnect this method
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>, layoutId: number, index: number) => {
    if (event.key === 'ArrowRight' && index < layouts.length - 1) {
      currentIndexRef.current = index + 1;
      handleLayoutSelect(layouts[currentIndexRef.current].layoutid);
    } else if (event.key === 'ArrowLeft' && index > 0) {
      currentIndexRef.current = index - 1;
      handleLayoutSelect(layouts[currentIndexRef.current].layoutid);
    }
  };

  return (
    <div className={styles.layoutSelector}>
      {layouts.map((layout, index) => (
        <LayoutSelectionComponent
          key={layout.layoutid}
          layout={layout}
          isSelected={selectedLayoutId === layout.layoutid}
          onSelect={() => handleLayoutSelect(layout.layoutid)}
        />
      ))}
    </div>
  );
};

export default LayoutSelectorComponent;
