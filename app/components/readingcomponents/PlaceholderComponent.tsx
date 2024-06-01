import { Reading } from '../../types/reading';
import Image from 'next/image';
import { Placeholder, StagePlaceholder } from '../../types';
import styles from './PlaceholderComponent.module.css';

const getBackSrc = ( reading: Reading ) => {
    return `/decks/${reading.folder}/${reading.deckBackImage}`;
}

const getImageSrc = (placeholder: Placeholder | StagePlaceholder, reading: Reading) => {
    switch (placeholder.imagetype) {
      case 'imageurl':
        return placeholder.imageurl || getBackSrc(reading);
      // Future case for 'deckback' or other types
      case 'deckback':
      default:
        return getBackSrc(reading);
    }
};

const PlaceholderComponent = ({ placeholder, index, reading }: { placeholder: Placeholder | StagePlaceholder, index: number, reading: Reading }) => (
  <div key={`ph${index}`} style={placeholder.style as React.CSSProperties}>
    <div style={{transform: 'translateY(80px)'}}>
    <Image
      src={getImageSrc(placeholder, reading)}
      alt=""
        width={placeholder.width > 0 ? placeholder.width : reading.cardwidth}
        height={placeholder.height > 0 ? placeholder.height : reading.cardheight}
    />
    {placeholder.labeltext && (
      <div className={styles.title}>
        {placeholder.labeltext}
      </div>
    )}
    </div>
  </div>
);

export default PlaceholderComponent;
