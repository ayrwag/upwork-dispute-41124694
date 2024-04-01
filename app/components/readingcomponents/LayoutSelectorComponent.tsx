import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Layout } from '../../types';
import LayoutSelectionComponent from './LayoutSelectionComponent'; // Import the new component
import { useAuthConfig } from '../../hooks/useAuthConfig';

interface LayoutSelectorProps {
  onLayoutSelect: (layoutId: number) => void;
}

const LayoutSelectorComponent: React.FC<LayoutSelectorProps> = ({ onLayoutSelect }) => {
  const [layouts, setLayouts] = useState<Layout[]>([]);
  const [selectedLayoutId, setSelectedLayoutId] = useState<number | null>(null);
  const currentIndexRef = useRef(0);
  const authConfig = useAuthConfig();

  useEffect(() => {
    const fetchLayouts = async () => {
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts`, authConfig);
        const data: Layout[] = response.data;
        setLayouts(data.filter(layout => !layout.isdeleted));
      } catch (error) {
        console.error('Failed to fetch layouts', error);
      }
    };
    fetchLayouts();
  }, []);

  useEffect(() => {
    const initialLayoutElement = document.querySelector('.layout') as HTMLElement;
    if (initialLayoutElement) {
      initialLayoutElement.focus();
    }
  }, [layouts]);

  const handleLayoutSelect = (layoutId: number) => {
    setSelectedLayoutId(layoutId);
    onLayoutSelect(layoutId);
  };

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
    <div className="layout-selector">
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
