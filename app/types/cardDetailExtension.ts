import { CardDetail } from './reading'; // Adjust the import based on your actual file structure

export default interface CardDetailExtension extends CardDetail {
    key: string;
    source: string;
    isAnimated: boolean;
    //isReversed: boolean;
    stylestart: React.CSSProperties;
    styleend: React.CSSProperties;
    animationDuration: number;
    sequence: number;
  }
