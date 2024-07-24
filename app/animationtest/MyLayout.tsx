import React from 'react';

const MyLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <header style={{ height: '70px', backgroundColor: '#f0f0f0' }}>
        <h1>Header</h1>
      </header>
      <main style={{ flex: 1, position: 'relative' }}>{children}</main>
      <footer style={{ height: '70px', backgroundColor: '#f0f0f0' }}>
        <p>Footer</p>
      </footer>
    </div>
  );
};

export default MyLayout;
