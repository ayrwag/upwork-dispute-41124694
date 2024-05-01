// ReadingCanvasProps.tsx
import { Reading } from './reading';
import { Layout } from './layout';
export type ReadingCanvasProps = {
    reading: Reading;
    layout: Layout | null;
    isAnimating: boolean;
    isPolling: boolean;
    onRequestInterpretation: () => void;
    onNavigate: (stageId: number) => void;
    onCloseReading: () => void;
};
