// app/components/FavoriteComponent.tsx
'use client';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuthConfig } from '@/app/hooks/useAuthConfig';
import { createAuthHeaders } from '@/lib/utils';
import Image from 'next/image';
import HeartSolid from '../../public/icons/heart.svg';
import HeartOutline from '../../public/icons/heart-ol.svg';
import styles from './FavoriteComponent.module.css';

interface FavoriteComponentProps {
  entityType: 'layout' | 'reading' | 'interpretation' | 'article' | 'collectivecards' | 'deck';
  entityId: number;
  isFavoriteOverride?: boolean;
}

const FavoriteComponent: React.FC<FavoriteComponentProps> = ({ entityType, entityId, isFavoriteOverride }) => {
  const [isFavorite, setIsFavorite] = useState<boolean>(isFavoriteOverride ?? false);
  const [isHidden, setIsHidden] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(!isFavoriteOverride);
  const [error, setError] = useState<string | null>(null);
  const token = useAuthConfig();

  useEffect(() => {
    if (isFavoriteOverride !== undefined) {
      setIsFavorite(isFavoriteOverride);
      setLoading(false);
      return;
    }

    const fetchFavoriteStatus = async () => {
      if (!token || token === 'invalid token') {
        setIsHidden(true);
        return;
      }

      try {
        const headers = createAuthHeaders(token);
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/favorites/type/${entityType}/entity/${entityId}`,
          headers
        );
        setIsFavorite(response.data.favorited);
      } catch (error: any) {
        if (error.response && error.response.status === 404) {
          setIsFavorite(false);
        } else {
          setError('Failed to load favorite status. Please try again later.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchFavoriteStatus();
  }, [entityType, entityId, token, isFavoriteOverride]);

  const toggleFavorite = async () => {
    if (!token || token === 'invalid token') {
      console.log('Invalid or missing token on toggle:', token);
      return;
    }

    try {
      setLoading(true);
      const headers = createAuthHeaders(token);

      if (isFavorite) {
        await axios.put(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/favorites/type/${entityType}/entity/${entityId}`,
          { favorited: false },
          headers
        );
        setIsFavorite(false);
      } else {
        await axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/favorites`,
          { entitytype: entityType, entityid: entityId },
          headers
        );
        setIsFavorite(true);
      }
    } catch (error: any) {
      if (error.response && error.response.status === 404) {
        setIsFavorite(false);
      } else {
        console.error('Error toggling favorite status:', error);
        setError('Failed to update favorite status. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (isHidden) {
    return null;
  }

  return (
    <div className={styles.favoriteContainer}>
      {error && <div className={styles.error}>{error}</div>}
      <Image
        src={loading ? HeartOutline : isFavorite ? HeartSolid : HeartOutline}
        alt={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        className={styles.favoriteIcon}
        onClick={toggleFavorite}
      />
    </div>
  );
};

export default FavoriteComponent;
