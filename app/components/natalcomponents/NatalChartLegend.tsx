// app/components/natalcomponents/NatalChartLegend.tsx
import React from 'react';
import styles from './NatalChart.module.css';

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

type HighlightType = keyof PlanetaryData | 'ascendant';

interface NatalChartLegendProps {
  sunsign: string;
  moonsign: string;
  ascendantsign: string;
  planets: PlanetaryData;
  highlightedPlanet: HighlightType | null;
  highlightedAspect: string | null;
  onPlanetHighlight: (planet: HighlightType | null) => void;
  onAspectHighlight: (aspect: string | null) => void;
}

const NatalChartLegend: React.FC<NatalChartLegendProps> = ({
  sunsign,
  moonsign,
  ascendantsign,
  planets,
  highlightedPlanet,
  highlightedAspect,
  onPlanetHighlight,
  onAspectHighlight
}) => {
  const planetSymbols: Record<keyof PlanetaryData, string> = {
    sun: '☉',
    moon: '☽',
    mercury: '☿',
    venus: '♀',
    mars: '♂',
    jupiter: '♃',
    saturn: '♄'
  };

  const aspectColors: Record<string, string> = {
    sextile: 'accent-color-blue',
    square: 'accent-color-red',
    trine: 'accent-color-green',
    opposition: 'accent-color-red',
  };

  return (
    <div className={styles.legendBox}>
      <h3 className={styles.placementsTitle}>Your Planetary Placements</h3>
      {[
        { key: 'sun', symbol: '☉', label: 'Sun Sign', value: sunsign },
        { key: 'moon', symbol: '☽', label: 'Moon Sign', value: moonsign },
        { key: 'ascendant', symbol: '↑', label: 'Ascending Sign', value: ascendantsign }
      ].map(({ key, symbol, label, value }) => (
        <div 
          key={key}
          className={`${styles.placement} ${highlightedPlanet === key ? styles.highlighted : ''}`}
          onMouseEnter={() => onPlanetHighlight(key as HighlightType)}
          onMouseLeave={() => onPlanetHighlight(null)}
        >
          <span className={styles.placementSymbol}>{symbol}</span>
          <span>{label}: {value}</span>
        </div>
      ))}

      <h3 className={styles.legendTitle}>Planets</h3>
      {Object.entries(planets)
        .filter(([planet]) => planet !== 'sun' && planet !== 'moon')
        .map(([planet]) => {
          const planetKey = planet as keyof PlanetaryData;
          return (
            <div 
              key={planet}
              className={`${styles.planetItem} ${highlightedPlanet === planetKey ? styles.highlighted : ''}`}
              onMouseEnter={() => onPlanetHighlight(planetKey)}
              onMouseLeave={() => onPlanetHighlight(null)}
            >
              <span className={styles.planetSymbol}>{planetSymbols[planetKey]}</span>
              <span>{planet.charAt(0).toUpperCase() + planet.slice(1)}</span>
            </div>
          );
        })}

      <h3 className={styles.legendTitle}>Aspects</h3>
      {[
        { type: 'sextile', color: 'var(--accent-color-blue)', desc: '60° - Harmonious opportunity' },
        { type: 'square', color: 'var(--accent-color-red)', desc: '90° - Dynamic tension' },
        { type: 'trine', color: 'var(--accent-color-green)', desc: '120° - Natural flow' },
        { type: 'opposition', color: 'var(--accent-color-red)', desc: '180° - Polarizing tension' },
      ].map((aspect) => (
        <div
          key={aspect.type}
          className={`${styles.aspectLine} ${highlightedAspect === aspect.type ? styles.highlighted : ''}`}
          onMouseEnter={() => onAspectHighlight(aspect.type)}
          onMouseLeave={() => onAspectHighlight(null)}
        >
          <div
            className={styles.aspectSample}
            style={{ background: `var(--${aspectColors[aspect.type]})` }}
          />
          <span className={styles.aspectText}>{aspect.desc}</span>
        </div>
      ))}
    </div>
  );
};

export default NatalChartLegend;
