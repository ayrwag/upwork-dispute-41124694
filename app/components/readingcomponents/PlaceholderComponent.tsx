// app/components/readingcomponents/PlaceholderComponent.tsx
import Image from 'next/image';
import { Placeholder, StagePlaceholder } from '../../types';
import styles from './PlaceholderComponent.module.css';

interface PlaceholderComponentProps {
  placeholder: Placeholder | StagePlaceholder;
  index: number;
  width: number;
  height: number;
  deckBackImage: string;
}

const getImageSrc = (placeholder: Placeholder | StagePlaceholder, deckBackImage: string) => {
  switch (placeholder.imagetype) {
    case 'imageurl':
      return placeholder.imageurl || deckBackImage;
    // Future case for 'deckback' or other types
    case 'deckback':
    default:
      return deckBackImage;
  }
};

const PlaceholderComponent: React.FC<PlaceholderComponentProps> = ({ placeholder, index, width, height, deckBackImage }) => {

  const top = `${placeholder.Animation?.initialy || 0}%`;
  const left = `${placeholder.Animation?.initialx || 0}%`;
  const placeholderWidth = (placeholder.Animation?.initialwidth || 100) / 100 * width;
  const placeholderHeight = (placeholder.Animation?.initialheight || 100) / 100 * height;
  const opacity = placeholder.Animation?.initialopacity || 1;
  const rotation = placeholder.Animation?.initialr || 0;
  const zIndex = placeholder.Animation?.initialz || 0;

  const initialStyle: React.CSSProperties = {
    position: 'absolute',
    top,
    left,
    width: placeholderWidth,
    height: placeholderHeight,
    opacity,
    transform: `rotate(${rotation}deg)`,
    zIndex,
    transformOrigin: 'center center'
  };

  return (
    <div key={`ph${index}`} style={initialStyle}>
      <Image
        src={getImageSrc(placeholder, deckBackImage)}
        alt=""
        width={placeholderWidth}
        height={placeholderHeight}
      />
      {placeholder.labeltext && (
        <div className={styles.title}>
          {placeholder.labeltext}
        </div>
      )}
    </div>
  );
};

export default PlaceholderComponent;
