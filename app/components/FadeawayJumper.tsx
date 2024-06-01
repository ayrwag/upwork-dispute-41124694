'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useState } from 'react';

interface FadeawayJumperProps {
  message: string;
  url: string;
}

const FadeawayJumper: React.FC<FadeawayJumperProps> = ({ message, url }) => {
  const router = useRouter();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      router.push(url);
    }, 2000);

    return () => clearTimeout(timer);
  }, [router, url]);

  const handleClick = () => {
    setVisible(false);
    router.push(url);
  };

  if (!visible) return null;

  return (
    <div
      onClick={handleClick}
      style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        padding: '1rem',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        color: 'white',
        borderRadius: '0.5rem',
        cursor: 'pointer',
        zIndex: 1000,
      }}
    >
      {message}
    </div>
  );
};

export default FadeawayJumper;
