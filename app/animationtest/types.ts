export interface AnimationState {
    F: 'front' | 'back';
    x: number;
    y: number;
    scale: number;
    delay: number;
    duration: number;
  }
  
  export interface AnimationObject {
    front: string;
    back: string;
    height: number;
    width: number;
    states: AnimationState[];
  }
  