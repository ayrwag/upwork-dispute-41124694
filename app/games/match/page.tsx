// app/games/tarotpuzzle/page.tsx
'use client';

import React from 'react';
import TarotPuzzleGame from './TarotPuzzleGame';
// Import directly - let's try this approach first

// Metadata is handled in layout.tsx or a separate metadata.ts file since this is a client component

export default function TarotPuzzlePage(): JSX.Element {
  return (
    <main>
      <TarotPuzzleGame />
    </main>
  );
}
