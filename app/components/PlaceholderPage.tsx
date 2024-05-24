'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

const PlaceholderPage = () => {
  const router = useRouter();
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1 className='text-lg font-bold'>Coming Soon</h1>
      <p className='text-lg font-bold'>This page is under construction. Check back later for updates!</p>
      <button className='btn btn-primary' onClick={() => router.push('/')}>Go Back Home</button>
    </div>
  );
}

export default PlaceholderPage;
