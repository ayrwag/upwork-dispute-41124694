import { AnimationObject } from './types';

export const animations: AnimationObject[] = [
  {
    front: '/test/image1.jpg',
    back: '/test/image2.png',
    height: 500,
    width: 300,
    states: [
      { F: 'front', x: 25, y: 25, scale: 1, delay: 0, duration: 2 },
      { F: 'back', x: 75, y: 15, scale: 1, delay: 2, duration: 2 },
      { F: 'front', x: 25, y: 25, scale: 1, delay: 0, duration: 2 },
    ]
  },
  {
    front: '/test/image1.jpg',
    back: '/test/image2.png',
    height: 500,
    width: 300,
    states: [
      { F: 'front', x: 75, y: 25, scale: 0.8, delay: 0, duration: 2 },
      { F: 'back', x: 85, y: 15, scale: 0.8, delay: 2, duration: 2 },
      { F: 'front', x: 75, y: 25, scale: 0.8, delay: 0, duration: 2 },
    ]
  },
  {
    front: '/test/image1.jpg',
    back: '/test/image2.png',
    height: 500,
    width: 300,
    states: [
      { F: 'front', x: 25, y: 75, scale: 0.6, delay: 0, duration: 2 },
      { F: 'back', x: 75, y: 65, scale: 0.6, delay: 2, duration: 2 },
      { F: 'front', x: 25, y: 75, scale: 0.6, delay: 0, duration: 2 },
    ]
  },
  {
    front: '/test/image1.jpg',
    back: '/test/image2.png',
    height: 500,
    width: 300,
    states: [
      { F: 'front', x: 75, y: 75, scale: 0.4, delay: 0, duration: 2 },
      { F: 'back', x: 85, y: 65, scale: 0.4, delay: 2, duration: 2 },
      { F: 'front', x: 75, y: 75, scale: 0.4, delay: 0, duration: 2 },
    ]
  }
];
