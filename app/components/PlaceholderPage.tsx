import React from 'react';
import Link from 'next/link';

const PlaceholderPage = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Coming Soon</h1>
      <p>This page is under construction. Check back later for updates!</p>
      <Link href="/" style={{ color: '#0070f3', textDecoration: 'underline' }}>
        Go Back Home
      </Link>
    </div>
  );
};

export default PlaceholderPage;
