// app/anim2/Scene.tsx
'use client';

import React, { useRef, useEffect, useState } from 'react';
import RenderableComponent from './RenderableComponent';
import styles from './Scene.module.css';
import { GraphicsData } from '@/app/types/animationData';

const PARENT_ELEMENT_NAME = 'canvasContent';

interface SceneProps {
  renderList: GraphicsData[];
  onAnimationsComplete: () => void;
}

const Scene: React.FC<SceneProps> = ({ renderList, onAnimationsComplete }) => {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [animationStatus, setAnimationStatus] = useState<boolean[]>([]);

  useEffect(() => {
    const maxDuration = renderList.reduce((max, component) => {
      return component.duration > max ? component.duration : max;
    }, 0);

    const timeoutDuration = maxDuration + 50;
    const timeoutId = setTimeout(() => {
      if (!animationStatus.every((status) => status)) {
        console.log("animation timed out.");
        onAnimationsComplete();
      }
    }, timeoutDuration);

    // Clean up the timeout if the component unmounts or the renderList changes
    return () => {
      clearTimeout(timeoutId);
    };
  }, [renderList, animationStatus, onAnimationsComplete]);

  useEffect(() => {
    const initialStatus = renderList.map(component => component.frontImage === component.backImage);
    setAnimationStatus(initialStatus);
    setIsLoading(false);
  }, [renderList]);

  const updateSceneDimensions = () => {
    const parentElement = document.getElementById(PARENT_ELEMENT_NAME);    
    if (parentElement) {
      const rect = parentElement.getBoundingClientRect();
      const baseWidth = 1920;
      const baseHeight = 1080;
      const aspectHeight = (baseHeight / baseWidth) * rect.width;
      if (aspectHeight <= rect.height) {
        setDimensions({width: rect.width, height: aspectHeight});
      } else {
        const scaleFactor = rect.height / baseHeight;
        setDimensions({width: baseWidth * scaleFactor, height: rect.height});
      }
    }
  };

  const debouncedUpdate = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const parentElement = document.getElementById(PARENT_ELEMENT_NAME);
    const resizeObserver = new ResizeObserver(() => {
      if (debouncedUpdate.current) {
        clearTimeout(debouncedUpdate.current);
      }

      debouncedUpdate.current = setTimeout(() => {
        updateSceneDimensions();
      }, 500); // 500ms delay
    });

    if (parentElement) {
      resizeObserver.observe(parentElement);
    }

    return () => {
      if (parentElement) {
        resizeObserver.unobserve(parentElement);
      }
      if (debouncedUpdate.current) {
        clearTimeout(debouncedUpdate.current);
      }
    };
  }, []);

  const handleAnimationComplete = (index: number) => {
    setAnimationStatus((prevStatus) => {
      const newStatus = [...prevStatus];
      newStatus[index] = true;
      return newStatus;
    });
  };

  useEffect(() => {
    if (animationStatus.every((status) => status)) {
      console.log('Scene reports all animations complete.');
      onAnimationsComplete();
    }
  }, [animationStatus, onAnimationsComplete]);

  if (isLoading) {
    return null;
  }

  return (
    <div 
      ref={sceneRef} 
      className={styles.contentContainer} 
      style={{
        top: 0,
        width: `${dimensions.width}px`,
        height: `${dimensions.height}px`,
      }}
    >
      <div className={styles.ratioedContent}>
        {renderList.map((component, index) => (
          <RenderableComponent
            key={index}
            graphicsData={component}
            sceneHeight={dimensions.height}
            sceneWidth={dimensions.width}
            onAnimationComplete={() => handleAnimationComplete(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Scene;
