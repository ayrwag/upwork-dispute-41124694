// ReadingInterpretationBox.tsx
import React from 'react';
import { Skeleton } from "@/components/ui/skeleton"

const ReadingInterpretationComponent = ({ output }: { output: string }) => {
  return (
    <>
      {output && output !== 'skeleton' && (
        <div style={{
          position: 'absolute',
          width: '245px', // Width is set to 245px
          maxHeight: '43%', // Max height set to 30% of the view height
          bottom: '3px', // Position from the bottom to give it a fixed placement within the view
          left: '3px', // Position from the left
          overflowY: 'auto' // Allows for vertical scrolling
        }}>
          <div className="p-2 bg-white shadow-lg rounded-lg">
            <h3 className="text-lg font-bold text-gray-800">Your Interpretation</h3>
            <p className="text-gray-600 text-sm">{output}</p>
          </div>
        </div>
      )}
      {output === 'skeleton' && (
        <div style={{
          position: 'absolute',
          width: '245px',
          maxHeight: '43%',
          bottom: '3px',
          left: '3px',
          overflowY: 'auto'
        }}>
          <Skeleton className="h-[245px] w-[245px] rounded-x1" />
        </div>
      )}
  </>
  );
}

export default ReadingInterpretationComponent;
