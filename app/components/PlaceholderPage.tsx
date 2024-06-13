'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import CustomButton from './CustomButton';

const PlaceholderPage = () => {
  const router = useRouter();
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1 className='text-lg font-bold'>Coming Soon</h1>
      <p className='text-lg font-bold'>This page is under construction. Check back later for updates!</p>
      <CustomButton type='close' onClick={() => router.push('/')}>
          Close
      </CustomButton>
    </div>
  );
}

export default PlaceholderPage;
