// app/components/readingcomponents/LayoutSelectorComponent.tsx
'use client';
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
  const [favoriteLayoutIds, setFavoriteLayoutIds] = useState<number[]>([]);
  const token = useAuthConfig();
  const router = useRouter();
  const user = useUserStore((state) => state.user);

  useEffect(() => {
    const fetchLayouts = async () => {
      try {
        const headers = createAuthHeaders(token);
        const response = await axios.get<Layout[]>(`${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts`, headers);
        const layoutsData = response.data.map(layout => ({ ...layout, layoutid: Number(layout.layoutid) })).filter(layout => !layout.isdeleted);
        setLayouts(layoutsData);
        return layoutsData;
      } catch (error) {
        console.error('Failed to fetch layouts', error);
        router.push('/error');
        return [];
      }
    };

    const fetchFavoriteLayouts = async () => {
      try {
        const headers = createAuthHeaders(token);
        const response = await axios.get<{ entityid: string }[]>(`${process.env.NEXT_PUBLIC_API_BASE_URL}/favorites/type/layout`, headers);
        const favoriteIds = response.data.map(fav => Number(fav.entityid));
        setFavoriteLayoutIds(favoriteIds);
      } catch (error) {
        setFavoriteLayoutIds([]);
      }
    };

    const fetchSampleLayouts = async () => {
      try {
        const response = await axios.get<Layout[]>(`${process.env.NEXT_PUBLIC_API_BASE_URL}/layouts/sample`);
        const sampleLayouts = response.data.map(layout => ({ ...layout, layoutid: Number(layout.layoutid) }));
        setLayouts(sampleLayouts);
      } catch (error) {
        console.error('Failed to fetch sample layouts', error);
      }
    };

    if (!user || !token || token === 'invalid token') {
      fetchSampleLayouts();
    } else {
      fetchLayouts().then(fetchedLayouts => {
        if (fetchedLayouts && fetchedLayouts.length > 0) {
          fetchFavoriteLayouts();
        }
      });
    }
  }, [token, router, user]);

  const showFavoriteSection = favoriteLayoutIds.length > 0;
  const showAllLayoutsSection = layouts.length > 0;
  const showHeadings = showFavoriteSection && showAllLayoutsSection;

return (
  <div className={styles.layoutSelector}>
    {showFavoriteSection && (
      <>
        {showHeadings && (
          <h2 className={styles.sectionHeading}>Your Favorite Layouts</h2>
        )}
        <div className={styles.tilesContainer}>
          {layouts
            .filter((layout) => favoriteLayoutIds.includes(layout.layoutid))
            .map((layout) => (
              <LayoutSelectionComponent
                key={layout.layoutid}
                layout={layout}
                onStartReading={() => onStartReading(layout.layoutid)}
                isFavorite={true}
              />
          ))}
        </div>
      </>
    )}
    {showAllLayoutsSection && (
      <>
        {showHeadings && (
          <h2 className={styles.sectionHeading}>All Layouts</h2>
        )}
        <div className={styles.tilesContainer}>
          {layouts
            .filter((layout) => !favoriteLayoutIds.includes(layout.layoutid))
            .map((layout) => (
              <LayoutSelectionComponent
                key={layout.layoutid}
                layout={layout}
                onStartReading={() => onStartReading(layout.layoutid)}
                isFavorite={false}
              />
            ))}
        </div>
      </>
    )}
  </div>
)};

export default LayoutSelectorComponent;
