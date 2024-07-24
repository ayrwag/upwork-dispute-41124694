import React from 'react';
import MyLayout from './MyLayout';
import MyContent from './MyContent';
import { animations } from './animations';

const MyPage: React.FC = () => {
  return (
    <MyLayout>
      <MyContent animations={animations} />
    </MyLayout>
  );
};

export default MyPage;
