// ReadingInterpretationBox.tsx
import React from 'react';
import { Skeleton } from "@/components/ui/skeleton"

const ReadingInterpretationComponent = ({ output }: { output: string }) => {
  return (
    <>
      {output && (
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
    </>
  );
}

export default ReadingInterpretationComponent;

/*
            {output === 'skeleton' && (
              <div className="flex items-center space-x-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-[150px]" />
                  <Skeleton className="h-4 w-[100px]" />
                </div>
              </div>
            )}
            {output !== 'skeleton' && (
              <p className="text-gray-600 text-sm">{output}</p>
            )}
*/