// components/mobile/CardModal.tsx
import React from 'react';
import styles from './CardModal.module.css';
import Image from 'next/image';

interface CardModalProps {
  isOpen: boolean;
  card: any; // Replace 'any' with your Card type
  onClose: () => void;
}

const CardModal: React.FC<CardModalProps> = ({ isOpen, card, onClose }) => {
  if (!isOpen || !card) return null;

  return (
    <div className={styles.modalOverlay}>
        <div className={styles.modalContent}>
            <Image 
                src={card.cardImageLink} 
                alt={card.cardName} 
                className={styles.fullScreenCardImage} 
                layout="responsive" 
                width={500} 
                height={500} 
            />
            <div className={styles.cardDetails}>
                <h2>{card.cardName}</h2>
                <p>{card.acceptedMeaning}</p>
            </div>
            <button onClick={onClose} className={styles.closeButton}>Close</button>
        </div>
    </div>
  );
};

export default CardModal;
