'use client';

import React, { useState, useEffect } from 'react';
import AALayout from '../components/AALayout';
import MainContent from './MainContent';
import ScalingComponent from '../components/ScalingComponent';
import { parseAnimationParagraph } from '../../lib/utils';
import { CardAnimation } from '../components/readingcomponents/animationStep';

const DEFAULT_PARAGRAPH = `x:5, y:5, z: 100, r: 0, s:1, b:1, o:1, f:'back'
x:15, y:15, z: 50, r: 0, s:0.875, b:2, o:1, f:'front'
x:25, y:25, z: 100, r: 0, s:0.75, b:1, o:1, f:'back'
x:35, y:35, z: 50, r: 0, s:0.625, b:2, o:1, f:'front'
x:45, y:45, z: 100, r: 0, s:0.5, b:1, o:1, f:'back'
x:55, y:55, z: 50, r: 0, s:0.5, b:2, o:1, f:'front'
x:65, y:65, z: 100, r: 0, s:0.625, b:1, o:1, f:'back'
x:75, y:75, z: 50, r: 0, s:0.75, b:2, o:1, f:'front'
x:85, y:85, z: 100, r: 0, s:0.875, b:1, o:1, f:'back'
x:95, y:95, z: 50, r: 0, s:1, b:2, o:1, f:'front'`;

const Page: React.FC = () => {
  const [inputText, setInputText] = useState(DEFAULT_PARAGRAPH);
  const [animationData, setAnimationData] = useState<CardAnimation[]>([]);
  const [canvasSize, setCanvasSize] = useState({ width: 1920, height: 1080 });

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputText(e.target.value);
  };

  const handleAnimate = () => {
    const parsedData: CardAnimation[] = inputText.split('\n').map((line) => parseAnimationParagraph(line));
    setAnimationData(parsedData);
  };

  const handleReset = (defaultParagraph: string) => {
    setInputText(defaultParagraph);
    const parsedData: CardAnimation[] = inputText.split('\n').map((line) => parseAnimationParagraph(line));
    setAnimationData(parsedData);
  };

  useEffect(() => {
    const updateCanvasSize = () => {
      const availableWidth = window.innerWidth;
      const availableHeight = window.innerHeight - 70; // accounting for header height
      const aspectRatio = 16 / 9;
      let width = availableWidth;
      let height = availableHeight;

      if (width / height > aspectRatio) {
        width = height * aspectRatio;
      } else {
        height = width / aspectRatio;
      }

      setCanvasSize({ width, height });
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);
    return () => window.removeEventListener('resize', updateCanvasSize);
  }, []);

  return (
    <AALayout>
      <ScalingComponent>
        <MainContent
          inputText={inputText}
          handleInputChange={handleInputChange}
          handleAnimate={handleAnimate}
          handleReset={() => handleReset(DEFAULT_PARAGRAPH)}
          animationData={animationData}
          canvasSize={canvasSize}
          defaultParagraph={DEFAULT_PARAGRAPH}
        />
      </ScalingComponent>
    </AALayout>
  );
};

export default Page;
