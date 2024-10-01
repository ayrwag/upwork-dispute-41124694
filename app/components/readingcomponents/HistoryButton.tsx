// app/components/readingcomponents/HistoryButton.tsx
import React from 'react';
import { useRouter } from 'next/navigation';
import CustomButton from '../CustomButton';

const HistoryButton: React.FC = () => {
  const router = useRouter();

  return (
    <CustomButton
      onClick={() => router.push('/reading')}
      buttonText="View Reading History"
      overrideStyles={{ width: '100%' }}
    />
  );
};

export default HistoryButton;
