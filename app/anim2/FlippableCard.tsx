import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './FlippableCard.module.css';

interface FlippableCardProps {
  faceImage: string;
  backImage: string;
  faceAlt: string;
  backAlt: string;
  isFlipped: boolean;
  width: number;
  height: number;
}

const flipVariants = {
  initial: { rotateY: 0 },
  flip: { rotateY: 180 },
};

const FlippableCard: React.FC<FlippableCardProps> = ({ faceImage, backImage, faceAlt, backAlt, isFlipped, width, height }) => {
  return (
    <motion.div
      className={styles.card}
      variants={flipVariants}
      initial="initial"
      animate={isFlipped ? 'flip' : 'initial'}
      transition={{ duration: 0.6 }}
      style={{ width, height }}
    >
      <div className={`${styles.card__face} ${styles.card__face__front}`} style={{ width, height }}>
        <Image src={faceImage} alt={faceAlt} width={width} height={height} />
      </div>
      <div className={`${styles.card__face} ${styles.card__face__back}`} style={{ width, height }}>
        <Image src={backImage} alt={backAlt} width={width} height={height} />
      </div>
    </motion.div>
  );
};

export default FlippableCard;
