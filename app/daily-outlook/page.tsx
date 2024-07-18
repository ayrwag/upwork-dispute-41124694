// app/daily-outlook/page.tsx
'use client';
import React from 'react';
import AALayout from '../components/AALayout';
import AnimatedCard from '../components/readingcomponents/AnimatedCard';
import { parseAnimationParagraph } from '../../lib/utils';

const testParagraph = "x:200, y:450, z: 100, r: 45, s:0.6, b:1, o:0, f:'back'; x:300, d:0, t:500, o:1, x:250, y:125, f:'front'; d:300, x:720, r:90; d:300, t:100, s:0.7; d:0, s:0.6; d:300, t:800, x:600, y:450, r:180, o:0.5, f:'back'; d:200, t:300, x:500, y:120, s:1.5, b:2; d:300, t:400, o:1, f:'front'; d:100, t:200, x:300, y:400, r:45, s:0.8; d:0, x:800, y:100, f:'front', o:0.5; d:100, t:300, s:1.2, b:1.5, o:1; d:300, t:500, x:200, y:450, r:270, s:0.9, o:0.3; d:300, x:1000, y:200, b:3, f:'back'; d:300, t:600, x:0, y:0, s:0.5, o:0.6; d:300, t:400, x:500, y:100, r:360, s:0.4, o:0.3; d:0, t:200, x:350, y:50, b:0.5, o:1, f:'front'; d:200, t:300, x:750, y:50, r:135, s:1, b:0.7, o:0.5; d:300, t:500, x:150, y:150, s:0.6, o:1, f:'back'; d:300, t:700, x:200, y:200, r:45, s:0.7, b:2, o:0.5; d:300, t:800, x:250, y:250, s:0.8, b:2.5, o:1; d:300, t:900, x:300, y:300, r:90, s:0.9, b:3, o:0.4, f:'front'; d:300, t:1000, x:750, y:350, r:135, s:1, b:3.5, o:1, f:'back'; d:300, t:1100, x:400, y:400, r:180, s:1.1, b:4, o:0.2, f:'front'; d:300, t:1200, x:750, y:450, r:225, s:1.2, b:4.5, o:1, f:'back'; d:300, t:1300, x:500, y:500, r:270, s:1.3, b:5, o:0.1; d:300, t:1400, x:750, y:550, r:315, s:1.4, b:5.5, o:0.9; d:300, t:1500, x:400, y:600, r:360, s:1.5, b:6, o:0.5, f:'front'; d:300, t:1600, x:750, y:650, r:405, s:1.6, b:6.5, o:0.25; d:300, t:1700, x:400, y:700, r:450, s:1.7, b:7, o:0.6; d:300, t:1800, x:750, y:750, r:495, s:1.8, b:7.5, o:0.5, f:'back'; d:300, t:1900, x:400, y:800, r:540, s:1.9, b:8, o:0.4; d:300, t:2000, x:750, y:850, r:585, s:2, b:8.5, o:0.3; d:300, t:2100, x:400, y:900, r:630, s:2.1, b:9, o:1, f:'front'; d:300, t:2200, x:750, y:950, r:675, s:2.2, b:9.5; d:300, t:2300, x:400, y:100, r:720, s:2.3, b:10; d:300, t:2400, x:750, y:150, r:765, s:2.4, b:10.5; d:300, t:2500, x:400, y:100, r:810, s:2.5, b:11, f:'back'; d:300, t:2600, x:750, y:150, r:855, s:2.6, b:11.5; d:300, t:2700, x:400, y:200, r:900, s:2.7, b:12; d:300, t:2800, x:750, y:250, r:945, s:2.8, b:12.5, f:'front'; d:300, t:2900, x:400, y:300, r:990, s:2.9, b:13; d:300, t:3000, x:750, y:350, r:1035, s:3, b:13.5; d:300, t:3100, x:400, y:400, r:1080, s:3.1, b:14, f:'back'; d:300, t:3200, x:750, y:450, r:1125, s:3.2, b:14.5; d:300, t:3300, x:400, y:500, r:1170, s:3.3, b:15, o:1";
const { startingAppearance, animationSteps } = parseAnimationParagraph(testParagraph);
const secondCardParagraph = "x:-400, y:350, z: 50, r: 0, s:0.5, b:2, o:1, f:'back'; d:1400, x:300, t:1500; x:250, y:125, f:'front'; d:1300, x:720, r:90; d:1300, t:100, s:0.7; d:0, s:0.6; d:13000, t:800, x:600, y:450, r:180, o:0.5, f:'back'";
const { startingAppearance: startingAppearance2, animationSteps: animationSteps2 } = parseAnimationParagraph(secondCardParagraph);

const Page = () => {
  const handleAnimationComplete = () => {
    console.log('Animation complete');
  };

  return (
    <AALayout>
      <AnimatedCard
        cardId="animated-card"
        frontSource="/decks/riderwaite/emperor.jpg"
        backSource="/decks/riderwaite/cardback.png"
        alt="Tarot Card"
        height={200}
        width={200}
        startingAppearance={startingAppearance}
        animationSteps={animationSteps}
        animationComplete={handleAnimationComplete}
      />
      <AnimatedCard
        cardId="animated-card-2"
        frontSource="/decks/riderwaite/emperor.jpg"
        backSource="/decks/riderwaite/cardback.png"
        alt="Tarot Card"
        height={200}
        width={200}
        startingAppearance={startingAppearance2}
        animationSteps={animationSteps2}
        animationComplete={handleAnimationComplete}
      />
    </AALayout>
  );
};

export default Page;
