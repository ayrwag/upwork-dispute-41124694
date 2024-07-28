import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { Appearance, AnimationStep, CardAnimation } from '../app/components/readingcomponents/animationStep';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const createAuthHeaders = (token: string) => {
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export function parseAnimationParagraph(paragraph: string): CardAnimation {
  const cardAnimation: CardAnimation = {
    startingAppearance: {
      position: { x: 0, y: 0, z: 0 },
      rotation: '0deg',
      horizontalScale: 2,
      verticalScale: 2,
      borderRadius: '0',
      opacity: 0.25,
      isFaceUp: false,
    },
    animationSteps: []
  };

  const sentences = paragraph.split(';').map(sentence => sentence.trim()).filter(Boolean);

  let initialAppearanceSet = false;
  let x: number = 0, y: number = 0, z: number = 0, r: number = 0, d: number = 0, t: number = 0;
  let h: number = 1, v: number = 1;
  let b: string = '0';
  let o: number = 1;
  let f: boolean = false;

  sentences.forEach((sentence, index) => {
    const parts = sentence.split(',').map(part => part.trim());
    parts.forEach(part => {
      const [key, value] = part.split(':').map(str => str.trim());

      switch (key) {
        case 'd':
          d = parseInt(value, 10) || 0;
          break;
        case 't':
          t = parseInt(value, 10) || 0;
          break;
        case 'x':
          x = parseFloat(value) || 0;
          break;
        case 'y':
          y = parseFloat(value) || 0;
          break;
        case 'z':
          z = parseFloat(value) || 0;
          break;
        case 'r':
          r = parseFloat(value) || 0;
          break;
        case 'h': // Horizontal scale
          h = parseFloat(value) || 2;
          break;
        case 'v': // Vertical scale
          v = parseFloat(value) || 2;
          break;
        case 'b':
          b = value || '0';
          break;
        case 'o':
          o = parseFloat(value) || 0.25;
          break;
        case 'f':
          f = value === "'front'";
          break;
        default:
          console.error(`Unknown key: ${key} with value: ${value}`);
          break;
      }
    });

    if (!initialAppearanceSet) {
      cardAnimation.startingAppearance = { 
        position: { x, y, z },
        rotation: `${r}deg`,
        horizontalScale: h,
        verticalScale: v,
        borderRadius: b,
        opacity: o,
        isFaceUp: f
      };
      initialAppearanceSet = true;
    } else {
      const step: AnimationStep = {
        time: t,
        delay: d,
        appearance: { 
          position: { x, y, z },
          rotation: `${r}deg`,
          horizontalScale: h,
          verticalScale: v,
          borderRadius: b,
          opacity: o,
          isFaceUp: f
        },
      };
      cardAnimation.animationSteps.push(step);
    }
  });

  if (!initialAppearanceSet) {
    throw new Error('No starting appearance found');
  }

  return cardAnimation;
}

/**
 * Scales and repositions the animation data based on the canvas size.
 * @param {Appearance} startingAppearance - The starting appearance of the animation.
 * @param {AnimationStep[]} animationSteps - The steps of the animation.
 * @param {number} canvasWidth - The width of the canvas.
 * @param {number} canvasHeight - The height of the canvas.
 * @returns {Object} An object containing scaled and repositioned startingAppearance and animationSteps.
 */
export function scaleAndPosition(
  startingAppearance: Appearance,
  animationSteps: AnimationStep[],
  canvasWidth: number,
  canvasHeight: number
): { startingAppearance: Appearance, animationSteps: AnimationStep[] } {
  const originalWidth = 1920;  // Original design width (1080p)
  const originalHeight = 1080; // Original design height (1080p)

  // Calculate scale factors
  const scaleX = canvasWidth / originalWidth;
  const scaleY = canvasHeight / originalHeight;
  const scale = Math.min(scaleX, scaleY); // Use uniform scaling

  // Function to adjust an individual Appearance
  const adjustAppearance = (appearance: Appearance): Appearance => {
    const adjustedPosition = {
      x: (appearance.position.x + originalWidth / 2) * scale - canvasWidth / 2,
      y: (appearance.position.y + originalHeight / 2) * scale - canvasHeight / 2,
      z: appearance.position.z
    };

    return {
      position: adjustedPosition,
      rotation: appearance.rotation,
      horizontalScale: appearance.horizontalScale * scale,
      verticalScale: appearance.verticalScale * scale,
      borderRadius: appearance.borderRadius,
      opacity: appearance.opacity,
      isFaceUp: appearance.isFaceUp
    };
  };

  // Adjust the startingAppearance
  const adjustedStartingAppearance = adjustAppearance(startingAppearance);

  // Adjust each step in animationSteps
  const adjustedAnimationSteps = animationSteps.map(step => ({
    ...step,
    appearance: adjustAppearance(step.appearance)
  }));

  return {
    startingAppearance: adjustedStartingAppearance,
    animationSteps: adjustedAnimationSteps
  };
}
