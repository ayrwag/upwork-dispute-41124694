'use client';

import React, { useState } from 'react';
import styles from './ReadingThumbnail.module.css';
import Scene from '../readingcomponents/Scene';
import { ThumbnailCanvasProps } from '../../types/ReadingCanvasProps';
import { GraphicsData } from '@/app/types/animationData';
import { createRenderableCards, createRenderablePlaceholders, createRenderableStagePlaceholders } from '@/lib/utils';

const ReadingThumbnail: React.FC<ThumbnailCanvasProps> = ({ reading, layout }) => {
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Create renderable items for Scene
  const renderableCards: GraphicsData[] = reading && layout
    ? createRenderableCards(layout, reading)
    : [];

  const renderablePlaceholders: GraphicsData[] = reading && layout
    ? createRenderablePlaceholders(layout, reading)
    : [];

  const renderableStagePlaceholders: GraphicsData[] = reading && layout
    ? createRenderableStagePlaceholders(layout, reading)
    : [];

  // Combined render list
  const renderList = renderableCards.concat(renderablePlaceholders).concat(renderableStagePlaceholders);

  // Handle the touch to toggle between full-screen and thumbnail
  const handleTouch = () => {
    setIsFullScreen(prevState => !prevState);
  };

  return (
    <div
      className={`${isFullScreen ? styles.fullScreen : ''}`}
      onClick={handleTouch}
    >
      <div id="canvasContent" className={styles.canvasContent}>
        {layout?.Stages[reading.readingstages.length - 1] && (
          <Scene
            renderList={renderList}
            onAnimationsComplete={() => {}}
          />
        )}
      </div>
    </div>
  );
};

export default ReadingThumbnail;
