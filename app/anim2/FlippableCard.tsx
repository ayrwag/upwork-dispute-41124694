import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './FlippableCard.module.css';

interface FlippableCardProps {
  faceImage: string;
  backImage: string;
  faceAlt: string;
  backAlt: string;
  isFaceUp: boolean;
  width: string;
  height: string;
}

const flipVariants = {
  initial: { rotateY: 0 },
  flip: { rotateY: 180 },
};

const FlippableCard: React.FC<FlippableCardProps> = ({
  faceImage,
  backImage,
  faceAlt,
  backAlt,
  isFaceUp,
  width,
  height,
}) => {
  const numericWidth = parseInt(width);
  const numericHeight = parseInt(height);

  console.log('FlippableCard props:', { faceImage, backImage, faceAlt, backAlt, isFaceUp, width, height });

  return (
    <motion.div
      className={styles.card}
      variants={flipVariants}
      initial="initial"
      animate={isFaceUp ? 'flip' : 'initial'}
      transition={{ duration: 0.6 }}
      style={{ width: numericWidth, height: numericHeight }}
    >
      <div className={`${styles.card__face} ${styles.card__face__front}`} style={{ width: numericWidth, height: numericHeight }}>
        <Image src={faceImage} alt={faceAlt} width={numericWidth} height={numericHeight} />
      </div>
      <div className={`${styles.card__face} ${styles.card__face__back}`} style={{ width: numericWidth, height: numericHeight }}>
        <Image src={backImage} alt={backAlt} width={numericWidth} height={numericHeight} />
      </div>
    </motion.div>
  );
};

export default FlippableCard;
