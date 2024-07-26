'use client';

import React, { useRef, useEffect, useState } from 'react';
import AnimatedCanvas from './AnimatedCanvas';
import { CardAnimation } from '../components/readingcomponents/animationStep';

interface MyContentProps {
  animations: CardAnimation[];
  headerHeight: number;
  footerHeight: number;
  onAnimationsComplete: () => void;
}

const MyContent: React.FC<MyContentProps> = ({ animations, headerHeight, footerHeight, onAnimationsComplete }) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const baseWidth = 1920;
      const baseHeight = 1080;
      const availableHeight = window.innerHeight - headerHeight - footerHeight;
      const scaleFactor = Math.min(window.innerWidth / baseWidth, availableHeight / baseHeight);
      const canvasWidth = baseWidth * scaleFactor;
      const canvasHeight = baseHeight * scaleFactor;
      setDimensions({ width: canvasWidth, height: canvasHeight });
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [headerHeight, footerHeight]);

  if (isLoading) {
    return null;
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <div ref={contentRef} style={{ position: 'absolute', top: headerHeight, left: '50%', transform: 'translate(-50%, 0)', width: `${dimensions.width}px`, height: `${dimensions.height}px`, overflow: 'hidden', backgroundColor: 'rgba(0, 0, 0, 0.1)' }}>
        <AnimatedCanvas animationData={animations} dimensions={dimensions} onAllAnimationsComplete={onAnimationsComplete} />
      </div>
    </div>
  );
};

export default MyContent;
