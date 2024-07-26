export interface AnimationStep {
    time: number; // The duration of the animation step in milliseconds.
    delay: number; // The delay before starting the animation step in milliseconds.
    appearance: Appearance;
}

export interface Appearance {
    position: { x: number, y: number, z: number };
    rotation: number;
    horizontalScale: number;
    verticalScale: number;
    borderRadius: string;
    opacity: number;
    isFaceUp: boolean;
}

export interface CardAnimation {
    startingAppearance: Appearance;
    animationSteps: AnimationStep[];
}
