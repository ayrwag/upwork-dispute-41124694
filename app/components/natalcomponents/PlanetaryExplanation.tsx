// app/components/natalcomponents/PlanetaryExplanation.tsx
import React from 'react';
import styles from '../../natalchart/Page.module.css';

interface PlanetaryPosition {
  latitude: number;
  longitude: number;
}

interface PlanetaryData {
  sun: PlanetaryPosition;
  moon: PlanetaryPosition;
  mars: PlanetaryPosition;
  venus: PlanetaryPosition;
  saturn: PlanetaryPosition;
  jupiter: PlanetaryPosition;
  mercury: PlanetaryPosition;
}

interface PlanetaryExplanationProps {
  planets: PlanetaryData;
}

const PlanetaryExplanation: React.FC<PlanetaryExplanationProps> = ({ planets }) => {
  const descriptions: Record<Exclude<keyof PlanetaryData, 'sun' | 'moon'>, string> = {
    mars: "shows how you assert yourself, your energy levels, and how you pursue your desires",
    venus: "influences your approach to love, beauty, pleasure, and material values",
    saturn: "indicates areas where you face challenges, learn discipline, and develop maturity",
    jupiter: "shows where you find expansion, good fortune, and philosophical growth",
    mercury: "reveals your communication style, learning approach, and thought patterns"
  };

  return (
    <div className={styles.explanationContent}>
      <h3>Planetary Placements</h3>
      <ul className={styles.planetList}>
        {Object.entries(planets)
          .filter(([planet]) => planet !== 'sun' && planet !== 'moon')
          .map(([planet, position]) => {
            const planetKey = planet as keyof typeof descriptions;
            return (
              <li key={planet}>
                <strong>{planet.charAt(0).toUpperCase() + planet.slice(1)}</strong>:{' '}
                <span>
                  Located at latitude {position.latitude.toFixed(2)}° 
                  and longitude {position.longitude.toFixed(2)}°.
                </span>{' '}
                This placement {descriptions[planetKey]}.
              </li>
            );
          })}
      </ul>
    </div>
  );
};

export default PlanetaryExplanation;
