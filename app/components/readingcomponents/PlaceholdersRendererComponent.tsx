import React from 'react';
import PlaceholderComponent from './PlaceholderComponent';
import { Placeholder, StagePlaceholder } from '../../types';

interface PlaceholdersRendererProps {
  placeholders: Placeholder[] | null;
  stagePlaceholders: StagePlaceholder[] | null;
  width: number;
  height: number;
  deckBackImage: string;
}

const PlaceholdersRendererComponent: React.FC<PlaceholdersRendererProps> = ({ placeholders, stagePlaceholders, width, height, deckBackImage }) => {
  const renderPlaceholders = () => {
    // Determine if we should combine stagePlaceholders with the original placeholders or just use the original placeholders
    const placeholdersToRender = stagePlaceholders && stagePlaceholders.length > 0
      ? [...stagePlaceholders, ...(placeholders || [])]
      : placeholders;

    return (
      <>
        {placeholdersToRender?.map((placeholder, index) => (
          <PlaceholderComponent 
            key={'ph' + index} 
            placeholder={placeholder} 
            index={index} 
            width={width}
            height={height}
            deckBackImage={deckBackImage} />
        ))}
      </>
    );
  };

  return <>{renderPlaceholders()}</>;
};

export default PlaceholdersRendererComponent;
