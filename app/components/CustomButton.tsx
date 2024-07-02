import React from 'react';
import Image from 'next/image';
import styles from './CustomButton.module.css';
import CostBadgeComponent from './readingcomponents/CostBadgeComponent';

interface CustomButtonProps {
  onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  iconSrc?: string;
  iconAlt?: string;
  buttonText?: string;
  showCostBadge?: boolean;
  cost?: number;
  userCoins?: number;
  children?: React.ReactNode;
  type?: 'action' | 'submit' | 'step' | 'close';
  overrideStyles?: React.CSSProperties;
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
}) => {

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
      onClick={onClick} 
      type={type === 'submit' ? 'submit' : 'button'} 
      style={overrideStyles}>
      {iconSrc && (
        <Image
          src={iconSrc}
          alt={iconAlt ?? ''}
          className={styles.startIcon}
        />
      )}
      {buttonText}
      <div className='col-span-1'>
        {showCostBadge && (
          <CostBadgeComponent cost={cost} coins={userCoins} />
        )}
      </div>
      {children}
    </button>
  );
};

export default CustomButton;
