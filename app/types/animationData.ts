// app/types/animationsData.ts
export interface AnimationData {
  animationid: number;
  description: string;
  duration: number;
  initial: {
    x: number;  // x position
    y: number;  // y position
    z?: number | null; // z position
    r?: number | null; // rotation
    height: number;  // height
    width: number;  // width
    opacity?: number | null; // opacity
  };
  animation?: {
    times: number[];  // animation times
    x: number[];  // x positions
    y: number[];  // y positions
    z: number[] | null; // z positions
    r: number[] | null; // rotations
    height: number[] | null; // heights
    width: number[] | null; // widths
    opacity: number[] | null; // opacities
  };
  flipstates?: boolean[]; // flip states
  fliptimer?: number[];   // flip timer
}

export interface GraphicsData extends AnimationData {
  id: number;
  frontImage?: string;
  backImage: string;
  title?: string;
  uiid?: number;
  type?: string;
}
