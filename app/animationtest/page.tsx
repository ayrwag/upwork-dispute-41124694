'use client';

import React from 'react';
import MyContent from './MyContent';
import { cardAnimations, cardAnimations2 } from './animationData';
import AALayout from '../components/AALayout';

const HEADER_HEIGHT = 92;
const FOOTER_HEIGHT = 25;

const MyPage: React.FC = () => {
  return (
    <AALayout>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <main style={{ flex: 1, position: 'relative' }}>
          <MyContent animations={cardAnimations} headerHeight={HEADER_HEIGHT} footerHeight={FOOTER_HEIGHT} />
          </main>
      </div>
    </AALayout>
  );
};

export default MyPage;
