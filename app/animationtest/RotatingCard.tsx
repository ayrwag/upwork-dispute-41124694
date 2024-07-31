import { FC } from 'react';
import { motion } from 'framer-motion';
import CardFace from './CardFace';

interface RotatingCardProps {
  frontSource: string;
  backSource: string;
  alt: string;
  isFront: boolean;
}

const RotatingCard: FC<RotatingCardProps> = ({ frontSource, backSource, alt, isFront }) => {
  return (
    <motion.div
      initial={{ rotateY: 0 }}
      animate={{ rotateY: isFront ? 0 : 180 }}
      transition={{ duration: 1, ease: 'linear' }}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        transformStyle: 'preserve-3d',
      }}
    >
      <CardFace imageUrl={frontSource} alt={alt} rotateY={0} />
      <CardFace imageUrl={backSource} alt={alt} rotateY={180} />
    </motion.div>
  );
};

export default RotatingCard;
