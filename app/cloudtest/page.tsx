'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { TextureLoader, OrthographicCamera, Mesh, Texture, MeshBasicMaterial } from 'three';
import { gsap } from 'gsap';

interface AnimatedImageProps {
  texture: Texture;
  position: [number, number, number];
  delay: number;
}

interface StationaryCloudProps {
  texture: Texture;
  duration: number;
}

function getRandomYPosition(): number {
  const rows = [0, 2, 4, 6, 8];
  return rows[Math.floor(Math.random() * rows.length)] - 4; // Adjusted to keep within visible range
}

function getRandomScaleAndDuration(): { scaleFactor: number, duration: number } {
  const scaleFactor = Math.random() * 6 + 4; // Random scale between 4 and 10
  const duration = 300 - (scaleFactor - 4) * (300 - 120) / (10 - 4); // Linear interpolation
  return { scaleFactor, duration };
}

function initiateHorizontalMovement(meshRef: React.RefObject<Mesh>, materialRef: React.RefObject<MeshBasicMaterial>, position: [number, number, number]) {
  if (meshRef.current && materialRef.current) {
    const { scaleFactor, duration } = getRandomScaleAndDuration();
    const startPositionX = position[0] - 4 * scaleFactor;
    const endPositionX = position[0] + 4 * scaleFactor;
    let startY = getRandomYPosition();

    meshRef.current.scale.set(scaleFactor, scaleFactor, 1); // Assuming initial plane geometry has aspect ratio 1:1
    meshRef.current.position.set(startPositionX, startY, position[2]);
    materialRef.current.opacity = 0;

    gsap.to(materialRef.current, { opacity: 1, duration: 20 }); // Fade in over 20 seconds

    gsap.to(meshRef.current.position, {
      x: endPositionX,
      duration: duration,
      ease: 'none',
      repeat: -1,
      onRepeat: () => {
        if (meshRef.current && materialRef.current) {
          startY = getRandomYPosition();
          meshRef.current.scale.set(scaleFactor, scaleFactor, 1); // Assuming initial plane geometry has aspect ratio 1:1
          meshRef.current.position.set(startPositionX, startY, position[2]);
          materialRef.current.opacity = 0;
          gsap.to(materialRef.current, { opacity: 1, duration: 20 }); // Fade in over 20 seconds
        }
      }
    });
  }
}

function AnimatedImage({ texture, position, delay }: AnimatedImageProps) {
  const meshRef = useRef<Mesh>(null);
  const materialRef = useRef<MeshBasicMaterial>(null);

  useEffect(() => {
    if (meshRef.current && materialRef.current) {
      const { width, height } = texture.image;
      const aspectRatio = width / height;

      const { scaleFactor, duration } = getRandomScaleAndDuration();
      meshRef.current.scale.set(scaleFactor, scaleFactor / aspectRatio, 1);

      const startPositionX = position[0] - 4 * scaleFactor; // Adjusted to start off-screen based on scale
      const endPositionX = position[0] + 4 * scaleFactor; // Adjusted to end off-screen based on scale
      let startY = getRandomYPosition();

      meshRef.current.position.set(startPositionX, startY, position[2]);
      materialRef.current.opacity = 0;

      gsap.to(meshRef.current.position, {
        x: endPositionX,
        duration: duration, // Dynamic duration based on scale
        delay: delay,
        repeat: -1,
        ease: 'none',
        onStart: () => {
          if (materialRef.current) {
            gsap.to(materialRef.current, { opacity: 1, duration: 20 }); // Fade in over 20 seconds
          }
        },
        onRepeat: () => {
          if (meshRef.current && materialRef.current) {
            startY = getRandomYPosition();
            const { scaleFactor, duration } = getRandomScaleAndDuration();
            meshRef.current.scale.set(scaleFactor, scaleFactor / aspectRatio, 1);
            meshRef.current.position.set(startPositionX, startY, position[2]);
            materialRef.current.opacity = 0;
            gsap.to(materialRef.current, { opacity: 1, duration: 20 }); // Fade in over 20 seconds
            gsap.to(meshRef.current.position, {
              x: endPositionX,
              duration: duration, // Update duration for each repeat
              repeat: -1,
              ease: 'none',
              onRepeat: () => {
                if (meshRef.current && materialRef.current) {
                  startY = getRandomYPosition();
                  const { scaleFactor, duration } = getRandomScaleAndDuration();
                  meshRef.current.scale.set(scaleFactor, scaleFactor / aspectRatio, 1);
                  meshRef.current.position.set(startPositionX, startY, position[2]);
                  materialRef.current.opacity = 0;
                  gsap.to(materialRef.current, { opacity: 1, duration: 20 }); // Fade in over 20 seconds
                  gsap.to(meshRef.current.position, {
                    x: endPositionX,
                    duration: duration, // Update duration for each repeat
                    repeat: -1,
                    ease: 'none'
                  });
                }
              }
            });
          }
        }
      });
    }
  }, [texture, position, delay]);

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={texture} transparent ref={materialRef} />
    </mesh>
  );
}

function StationaryCloud({ texture, duration }: StationaryCloudProps) {
  const meshRef = useRef<Mesh>(null);
  const materialRef = useRef<MeshBasicMaterial>(null);

  useEffect(() => {
    if (meshRef.current && materialRef.current) {
      const { width, height } = texture.image;
      const aspectRatio = width / height;

      const { scaleFactor } = getRandomScaleAndDuration();
      meshRef.current.scale.set(scaleFactor, scaleFactor / aspectRatio, 1);

      const randomX = Math.random() * 20 - 10;
      const randomY = getRandomYPosition();

      meshRef.current.position.set(randomX, randomY, 0);
      materialRef.current.opacity = 1;

      gsap.to(materialRef.current, {
        opacity: 0,
        duration: duration,
        onComplete: () => {
          initiateHorizontalMovement(meshRef, materialRef, [randomX, randomY, 0]);
        }
      });
    }
  }, [texture, duration]);

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={texture} transparent ref={materialRef} />
    </mesh>
  );
}

function Scene() {
  const cameraRef = useRef<OrthographicCamera>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [textures, setTextures] = useState<Texture[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });

      const handleResize = () => {
        setDimensions({ width: window.innerWidth, height: window.innerHeight });
      };
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const loader = new TextureLoader();
      const imagePaths = Array.from({ length: 5 }, (_, i) => `/landing/clouds/cloud${String(i + 1)}.png`);
      Promise.all(imagePaths.map(path => new Promise<Texture>((resolve) => {
        loader.load(path, resolve);
      }))).then(loadedTextures => {
        setTextures(loadedTextures);
      });
    }
  }, []);

  const gridCols = 5;
  const gridRows = 1;
  const gridWidth = gridCols * 2; // each image 2 units wide
  const gridHeight = gridRows * 2; // each image 2 units tall

  useEffect(() => {
    if (cameraRef.current && dimensions.width > 0 && dimensions.height > 0) {
      const aspect = dimensions.width / dimensions.height;
      cameraRef.current.left = -aspect * (gridWidth / 2);
      cameraRef.current.right = aspect * (gridWidth / 2);
      cameraRef.current.top = gridHeight / 2;
      cameraRef.current.bottom = -gridHeight / 2;
      cameraRef.current.near = 0.1;
      cameraRef.current.far = 1000;
      cameraRef.current.position.set(0, 0, 10);
      cameraRef.current.updateProjectionMatrix();
    }
  }, [gridWidth, gridHeight, dimensions]);

  const fadeOutDurations = [10, 14, 19, 24, 60];

  return (
    <Canvas style={{ backgroundColor: 'deepskyblue' }} gl={{ alpha: true }}>
      <orthographicCamera ref={cameraRef} />
      <ambientLight intensity={0.5} />
      {textures.map((texture, index) => (
        <StationaryCloud key={index} texture={texture} duration={fadeOutDurations[index]} />
      ))}
      {textures.map((texture, index) => {
        const col = index % gridCols;
        const row = Math.floor(index / gridCols);
        const x = col * 2 - (gridCols - 1);
        const y = (gridRows - 1) - row * 2;
        const delay = index * 1; // Stagger start time for each cloud
        return <AnimatedImage key={index} texture={texture} position={[x, y, 0]} delay={delay} />;
      })}
    </Canvas>
  );
}

export default function App() {
  return (
    <div style={{ height: '100vh', width: '100vw' }}>
      <Scene />
    </div>
  );
}
