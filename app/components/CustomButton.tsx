import React from 'react';
import Image from 'next/image';
import styles from './CustomButton.module.css';
import CostBadgeComponent from './readingcomponents/CostBadgeComponent';

interface CustomButtonProps {
  onClick: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  iconSrc?: string;
  iconAlt?: string;
  buttonText?: string;
  showCostBadge?: boolean;
  cost?: number;
  userCoins?: number;
  children?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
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
  type = 'button'
}) => {
  return (
    <button className={styles.actionButton} onClick={onClick} type={type}>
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
