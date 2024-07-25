import React from 'react';

const MyLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <main style={{ flex: 1, position: 'relative' }}>{children}</main>
    </div>
  );
};

export default MyLayout;
