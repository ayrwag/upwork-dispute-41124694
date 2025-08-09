// app/components/CustomButton.tsx
'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import styles from './CustomButton.module.css';
import CostBadgeComponent from './readingcomponents/CostBadgeComponent';

interface CustomButtonProps {
  onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => Promise<void> | void;
  iconSrc?: string;
  iconAlt?: string;
  buttonText?: string;
  showCostBadge?: boolean;
  cost?: number;
  userCoins?: number;
  children?: React.ReactNode;
  type?: 'action' | 'submit' | 'step' | 'close';
  overrideStyles?: React.CSSProperties;
  loadingMessage?: string;
  disabled?: boolean;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  onClick,
  iconSrc,
  iconAlt,
  buttonText,
  showCostBadge = false,
  cost = 0,
  userCoins = 0,
  children,
  type = 'action',
  overrideStyles,
  loadingMessage = 'Loading...',
  disabled = false,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    if (isLoading) return;
    setIsLoading(true);

    if (onClick) {
      try {
        await onClick(event);
      } finally {
        setIsLoading(false);
      }
    } else {
      setIsLoading(false);
    }
  };

  let buttonStyle = styles.actionButton;
  switch (type) {
    case 'close':
      buttonStyle = styles.closeButton;
      break;
    case 'step':
      buttonStyle = styles.stepButton;
      break;
    case 'submit':
      buttonStyle = styles.submitButton;
      break;
  }

  return (
    <button 
      className={buttonStyle} 
      onClick={handleClick} 
      type={type === 'submit' ? 'submit' : 'button'} 
      style={overrideStyles}
      disabled={isLoading || disabled}>
      {iconSrc && !isLoading && (
        <Image
          src={iconSrc}
          alt={iconAlt ?? ''}
          className={styles.startIcon}
        />
      )}
      {isLoading ? loadingMessage : buttonText}
      <div className='col-span-1'>
        {showCostBadge && !isLoading && (
          <CostBadgeComponent cost={cost} coins={userCoins} />
        )}
      </div>
      {!isLoading && children}
    </button>
  );
};

export default CustomButton;
