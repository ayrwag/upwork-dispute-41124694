'use client';

import React from 'react';
import MyLayout from './MyLayout';
import MyContent from './MyContent';
import { cardAnimations } from './animationData';
import AALayout from '../components/AALayout';

const HEADER_HEIGHT = 92;
const FOOTER_HEIGHT = 25;

const MyPage: React.FC = () => {
  return (
    <AALayout>
      <MyLayout>
        <MyContent animations={cardAnimations} headerHeight={HEADER_HEIGHT} footerHeight={FOOTER_HEIGHT} />
      </MyLayout>
    </AALayout>
  );
};

export default MyPage;
