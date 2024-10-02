import React, { useState, MouseEvent } from 'react';

interface GradientButtonProps {
  children: React.ReactNode;
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;
}

const GradientButton: React.FC<GradientButtonProps> = ({ children, onClick }) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isActive, setIsActive] = useState<boolean>(false);

  return (
    <div
      style={{
        display: 'inline-block',
        cursor: 'pointer',
        userSelect: 'none',
        fontSize: '16px',
        fontWeight: 'bold',
        color: 'inherit',
        transform: isActive ? 'scale(0.98)' : isHovered ? 'scale(1.02)' : 'scale(1)',
        transition: 'transform 0.1s ease-in-out',
        width: '100%',
        height: '3.2rem',
        position: 'relative',
        borderRadius: '4vw',
        overflow: 'hidden',
      }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseDown={() => setIsActive(true)}
      onMouseUp={() => setIsActive(false)}
    >
      <svg width="100%" height="100%" viewBox="0 0 200 60" preserveAspectRatio="none">
        <defs>
          {/* Adding middle color between the two outer colors */}
          <linearGradient id="borderGradient" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#AAE1FF" />   {/* Light Blue */}
            <stop offset="50%" stopColor="#D77FFF" />  {/* Middle Color (Light Purple) */}
            <stop offset="100%" stopColor="#FFBFE2" /> {/* Light Pink */}
          </linearGradient>
          <mask id="buttonMask">
            <rect width="100%" height="100%" fill="white" rx="4vw" />
            <rect x="1%" y="3.33%" width="98%" height="93.33%" fill="black" rx="3.8vw" />
          </mask>
        </defs>

        {/* Apply the mask to display only the rounded gradient border */}
        <g mask="url(#buttonMask)">
          <rect width="100%" height="100%" fill="url(#borderGradient)" rx="4vw" />
        </g>

        {/* Translucent inner background */}
        <rect x="1%" y="3.33%" width="98%" height="93.33%" fill="rgba(255, 255, 255, 0.2)" rx="3.8vw" />
      </svg>
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '100%',
        textAlign: 'center',
      }}>
        {children}
      </div>
    </div>
  );
};

export default GradientButton;
