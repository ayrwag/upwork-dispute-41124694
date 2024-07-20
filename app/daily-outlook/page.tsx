'use client';

import React, { useState, ChangeEvent, useLayoutEffect } from 'react';
import AALayout from '../components/AALayout';
import AnimatedCanvas from './AnimatedCanvas';
import { parseAnimationParagraph, scaleAndPosition } from '../../lib/utils';
import AnimationStep, { Appearance } from '../components/readingcomponents/animationStep';
import styles from './daily-outlook.module.css';

const defaultText = `x:100, y:200, z: 100, r: 45, s:0.6, b:1, o:1, f:'back'; d:1000, t: 500, x:1100, o:1, y:100, f:'front'
x:200, y:150, z: 50, r: 0, s:0.5, b:2, o:1, f:'back'; d:1400, x:250, t:1500; x:100, y:50, f:'front'`;

const Page: React.FC = () => {
  const [inputText, setInputText] = useState<string>(defaultText);
  const [animationData, setAnimationData] = useState<{ startingAppearance: Appearance, animationSteps: AnimationStep[] }[]>([]);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const [scale, setScale] = useState(1);

  const aspectRatio = 1920 / 1080;

  useLayoutEffect(() => {
    function updateSize() {
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const headerHeight = 70;
      const footerHeight = 200;
      const availableHeight = vh - headerHeight - footerHeight;
      const availableWidth = vw;

      let canvasHeight, canvasWidth;

      if (availableWidth / availableHeight > aspectRatio) {
        canvasHeight = availableHeight;
        canvasWidth = canvasHeight * aspectRatio;
      } else {
        canvasWidth = availableWidth;
        canvasHeight = canvasWidth / aspectRatio;
      }

      const scale = Math.min(canvasWidth / 1920, canvasHeight / 1080);

      setCanvasSize({
        width: canvasWidth,
        height: canvasHeight
      });

      setScale(scale);

      console.log(`Canvas size - width: ${canvasWidth}, height: ${canvasHeight}`);
      console.log(`Scale factor: ${scale}`);
    }

    window.addEventListener('resize', updateSize);
    updateSize();
    return () => window.removeEventListener('resize', updateSize);
  }, [aspectRatio]);

  const parseInput = (text: string): void => {
    const lines = text.split('\n').map(line => line.trim()).filter(line => line);
    const parsedData = lines.map(line => parseAnimationParagraph(line));
    const scaledData = parsedData.map(data => {
      const adjustedData = scaleAndPosition(data.startingAppearance, data.animationSteps, canvasSize.width, canvasSize.height);
      console.log("Starting appearance:", data.startingAppearance, "adjusted to:", adjustedData.startingAppearance);
      console.log("Starting animationSteps:", data.animationSteps, "adjusted to:", adjustedData.animationSteps);
      return adjustedData;
    });
    setAnimationData(scaledData);
  };

  const handleInputChange = (event: ChangeEvent<HTMLTextAreaElement>): void => {
    setInputText(event.target.value);
  };

  const handleAnimate = (): void => {
    localStorage.setItem('animationText', inputText);
    parseInput(inputText);
  };

  const handleReset = (): void => {
    const animationText = localStorage.getItem('animationText') || defaultText;
    setInputText(animationText);
    parseInput(animationText);
  };

  return (
    <AALayout>
      <div className={styles.container}>
        <div id="scaled-ui-wrapper" style={{ transform: `translate(-50%, -50%) scale(${scale})`, transformOrigin: 'top left', width: '1920px', height: `calc(100vh - 70px)`, position: 'absolute', top: 'calc(50% + 35px)', left: '50%' }}>
          <AnimatedCanvas
            animationData={animationData}
            canvasSize={canvasSize}
          />
          <div className={styles.controlPanel}>
            <textarea
              className={styles.textarea}
              value={inputText}
              onChange={handleInputChange}
              rows={4}
            />
            <div className={styles.buttonGroup}>
              <button onClick={handleAnimate} className={styles.primaryButton}>Save and Start Animation</button>
              <button onClick={handleReset} className={styles.secondaryButton}>Reset</button>
            </div>
          </div>
        </div>
      </div>
    </AALayout>
  );
};

export default Page;
