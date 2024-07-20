import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import AnimationStep, { Appearance } from '../app/components/readingcomponents/animationStep';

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

export function parseAnimationParagraph(paragraph: string): { startingAppearance: Appearance, animationSteps: AnimationStep[] } {
  console.log("Input Paragraph:", paragraph);

  const sentences = paragraph.split(';').map(sentence => sentence.trim()).filter(Boolean);

  const animationSteps: AnimationStep[] = [];
  let startingAppearance: Appearance = {
    position: { x: 0, y: 0, z: 0 },
    rotation: 0,
    scale: 0,
    borderRadius: '0',
    opacity: 0,
    isFaceUp: false,
  };
  let initialAppearanceSet = false;
  let x: number, y: number, z: number, r: number, d: number, t: number = 0;
  let s: number, o: number = 1;
  let b: string = '0';
  let f: boolean;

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
        case 'r':
          r = parseFloat(value) || 0;
          break;
        case 's':
          s = parseFloat(value) || 0;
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
      startingAppearance = { 
        position: { x, y, z },
        rotation: r,
        scale: s,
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
          rotation: r,
          scale: s,
          borderRadius: b,
          opacity: o,
          isFaceUp: f
        },
      };
      animationSteps.push(step);
    }
  });

  if (!initialAppearanceSet) {
    throw new Error('No starting appearance found');
  }

  return { startingAppearance, animationSteps };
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

    console.log(`Adjusting appearance: original x=${appearance.position.x}, y=${appearance.position.y}, adjusted x=${adjustedPosition.x}, y=${adjustedPosition.y}, scale=${appearance.scale}`);

    return {
      position: adjustedPosition,
      rotation: appearance.rotation,
      scale: appearance.scale * scale,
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
