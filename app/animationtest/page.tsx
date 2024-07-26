'use client';

import React, { useState } from 'react';
import MyContent from './MyContent';
import { cardAnimations, cardAnimations2 } from './animationData';
import AALayout from '../components/AALayout';

const HEADER_HEIGHT = 92;
const FOOTER_HEIGHT = 25;

const MyPage: React.FC = () => {
  const [animations, setAnimations] = useState(cardAnimations);

  const handleAllAnimationsComplete = () => {
    // Set the second set of animations when the first set completes
    setAnimations(cardAnimations2);
  };

  return (
    <AALayout>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <main style={{ flex: 1, position: 'relative' }}>
          <MyContent
            animations={animations}
            headerHeight={HEADER_HEIGHT}
            footerHeight={FOOTER_HEIGHT}
            onAnimationsComplete={handleAllAnimationsComplete}
          />
        </main>
      </div>
    </AALayout>
  );
};

export default MyPage;
