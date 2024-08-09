// app/types/animationsData.ts
import { CardDetail } from "./reading";

export interface AnimationData {
  initial: {
    x: number;  // x position
    y: number;  // y position
    z?: number | null; // z position
    r?: number | null; // rotation
    h: number;  // height
    w: number;  // width
    o?: number | null; // opacity
  };
  duration: number;
  animation: {
    t: number[];  // animation times
    x: number[];  // x positions
    y: number[];  // y positions
    z?: number[] | null; // z positions
    r?: number[] | null; // rotations
    h?: number[] | null; // heights
    w?: number[] | null; // widths
    o?: number[] | null; // opacities
  };
  flipStates: boolean[]; // flip states
  flipTimer: number[];   // flip timer
}

export interface CardExtension {
  source: string;
  key: string;
  flag: boolean;
}

export interface NonAnimatedData {
  initial: {
    x: number;  // x position
    y: number;  // y position
    z?: number | null; // z position
    r?: number | null; // rotation
    h: number;  // height
    w: number;  // width
    o?: number | null; // opacity
  };
}

export type NewCardDetail = CardDetail & CardExtension & AnimationData;
export type PlaceholderDetail = CardDetail & CardExtension & NonAnimatedData;
