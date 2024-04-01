import React from 'react';
import PlaceholderComponent from './PlaceholderComponent';
import { Layout, Reading } from '../../types'; // Assume these types are defined appropriately

interface PlaceholdersRendererProps {
  reading: Reading;
  layout: Layout | null;
}

const PlaceholdersRendererComponent: React.FC<PlaceholdersRendererProps> = ({ reading, layout }) => {
  const renderPlaceholders = () => {
    const latestStageIndex = reading.readingstages.length - 1;
    const stagePlaceholders = layout?.Stages?.[latestStageIndex]?.StagePlaceholders;

    // Determine if we should combine stagePlaceholders with the original placeholders or just use the original placeholders
    const placeholdersToRender = stagePlaceholders && stagePlaceholders.length > 0
      ? [...stagePlaceholders, ...(layout?.Placeholders || [])]
      : layout?.Placeholders;

    return (
      <>
        {placeholdersToRender?.map((placeholder, index) => (
          <PlaceholderComponent key={'ph' + index} placeholder={placeholder} index={index} reading={reading} />
        ))}
      </>
    );
  };

  return <>{renderPlaceholders()}</>;
};

export default PlaceholdersRendererComponent;
