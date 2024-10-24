// ReadingCanvasProps.tsx
import { Reading } from './reading';
import { Layout } from './layout';
export type ReadingCanvasProps = {
    reading: Reading;
    layout: Layout | null;
    isOld?: boolean;
    onRequestInterpretation: () => void;
    onNavigate: (stageId: number) => void;
    onCloseReading: () => void;
    error?: string | undefined;
};

export type ThumbnailCanvasProps = {
    reading: Reading;
    layout: Layout | null;
}
