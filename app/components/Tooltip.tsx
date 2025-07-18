// app/components/Tooltip.tsx
'use client';
import React, { useState, ReactNode, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import styles from './Tooltip.module.css';

interface TooltipProps {
  text: string;
  children: ReactNode;
  visible?: boolean;
  position?: { left: number; top: number; width: number } | null;
  onClose?: () => void;
}

const Tooltip: React.FC<TooltipProps> = ({ text, children, visible, position, onClose }) => {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const iconRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof visible === 'boolean') setIsVisible(visible);
  }, [visible]);

  // Close on escape
  useEffect(() => {
    if (!isVisible) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onClose) onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isVisible, onClose]);

  // Tooltip content
  const tooltipContent = position && isVisible ? (
    ReactDOM.createPortal(
      <div
        className={styles.portalTooltip}
        style={{
          position: 'absolute',
          left: position.left + position.width / 2,
          top: position.top - 8, // 8px above the icon, adjust as needed
          transform: 'translateX(-50%)',
          zIndex: 9999,
        }}
        onMouseLeave={onClose}
      >
        {text}
      </div>,
      document.getElementById('tooltip-root') as HTMLElement
    )
  ) : null;

  return (
    <div
      ref={iconRef}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => { setIsVisible(false); if (onClose) onClose(); }}
      onFocus={() => setIsVisible(true)}
      onBlur={() => { setIsVisible(false); if (onClose) onClose(); }}
      tabIndex={0}
      style={{ display: 'inline-block' }}
    >
      {children}
      {tooltipContent}
    </div>
  );
};

export default Tooltip;
