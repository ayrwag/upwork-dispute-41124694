// app/anim2/page.tsx
'use client';

import React, { useState } from 'react';
import Scene from './Scene';
import AALayout from '../components/AALayout';
import { cardAnimations, cardAnimations2 } from './animationTestData';
import styles from './page.module.css';

const HEADER_HEIGHT = 92;
const FOOTER_HEIGHT = 25;

const App: React.FC = () => {
  const [animations, setAnimations] = useState(cardAnimations);
  const [isComplete, setIsComplete] = useState(false);

  const handleAllAnimationsComplete = () => {
    console.log('All animations are complete at the page level!');
    if (!isComplete) {
      console.log('Switching to second set of animations');
      setIsComplete(true);
      setAnimations(cardAnimations2);
    }
  };

  return (
    <AALayout>
      <div className={styles.fullHeightFlex}>
        <main className={styles.relativeFlex}>
          <div className="App">
            <Scene 
              animations={animations}
              headerHeight={HEADER_HEIGHT}
              footerHeight={FOOTER_HEIGHT}
              onAnimationsComplete={handleAllAnimationsComplete}
            />
          </div>
        </main>
      </div>
    </AALayout>
  );
};

export default App;
