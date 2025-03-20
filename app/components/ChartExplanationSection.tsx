// app/components/ChartExplanationSection.tsx
import React from 'react';
import styles from '../natalchart/Page.module.css';
import BirthDataDisplay from './BirthDataDisplay';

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

interface NatalChartData {
  sunsign: string;
  moonsign: string;
  ascendantsign: string;
  planets: PlanetaryData;
  interpretation?: string;
}

interface BirthLocationData {
  userlocationid: number;
  userid: number;
  locationtype: string;
  displayname: string;
  latitude: number;
  longitude: number;
  locationtext: string | null;
  timezone: string;
  createdAt: string;
  updatedAt: string;
}

interface ChartExplanationSectionProps {
  user: any;
  showBirthData: boolean;
  toggleBirthData: () => void;
  birthData: BirthLocationData | null;
  isLoading: boolean;
  isPolling: boolean;
  pollFailed: boolean;
  chartData: NatalChartData;
}

const ChartExplanationSection: React.FC<ChartExplanationSectionProps> = ({
  user,
  showBirthData,
  toggleBirthData,
  birthData,
  isLoading,
  isPolling,
  pollFailed,
  chartData,
}) => {
  // Helper to strip any <html> tags.
  const sanitizeInterpretation = (html: string): string => {
    return html ? html.replace(/<html>/gi, '').replace(/<\/html>/gi, '') : '';
  };

  return (
    <div className={styles.chartExplanationSection}>
      <div className={styles.explanationHeader}>
        <h2>Your Natal Chart Explained</h2>
        {user && (
          <button
            className={styles.birthDataToggle}
            onClick={toggleBirthData}
          >
            {showBirthData ? 'Hide Birth Data' : 'Show Birth Data'}
          </button>
        )}
      </div>

      {showBirthData && (
        <BirthDataDisplay
          birthData={birthData}
          isLoading={isLoading}
        />
      )}

      {/* Interpretation from API */}
      {chartData.interpretation ? (
        <div
          className={styles.explanationContent}
          dangerouslySetInnerHTML={{ 
            __html: sanitizeInterpretation(chartData.interpretation) 
          }}
        />
      ) : isPolling ? (
        <div className={styles.loadingIndicator}>
          Generating your personalized interpretation...
        </div>
      ) : pollFailed ? (
        <div className={styles.error}>
          The interpretation is not available now. Please return to this page again later.
        </div>
      ) : null}

      {/* How to Read Your Chart section */}
      <div className={styles.explanationContent}>
        <h3>How to Read Your Chart</h3>
        <p>
          Your natal chart is a map of the sky at the moment of your birth. It shows the positions of 
          the planets, the Sun, and the Moon, as well as their relationships to each other.
        </p>
        <p>
          The chart is divided into 12 houses, each representing different areas of your life. 
          The planets placed in these houses influence how their energies manifest in your life.
        </p>
        <p>
          The combination of your Sun, Moon, and Ascending signs provides the foundation of your personality. 
          The planets and their aspects add layers of complexity, revealing your strengths, challenges, and areas of focus.
        </p>
        <p>
          Use this chart as a tool for self-reflection and understanding your unique journey in life.
        </p>
        {isPolling && (
          <p style={{ fontStyle: 'italic' }}>
            (Your detailed interpretation is being generated and will appear soon.)
          </p>
        )}
      </div>

      {/* Core Signs Explanation */}
      <div className={styles.explanationContent}>
        <h3>Your Core Signs</h3>
        <div className={styles.signSection}>
          <strong>Sun Sign ({chartData.sunsign}):</strong> Your core identity and ego. It represents 
          your purpose in life, your conscious mind, and how you express your will.
        </div>
        <div className={styles.signSection}>
          <strong>Moon Sign ({chartData.moonsign}):</strong> Your emotional nature and subconscious mind.
          It reflects your inner emotional needs and instinctive reactions.
        </div>
        <div className={styles.signSection}>
          <strong>Ascending Sign ({chartData.ascendantsign}):</strong> How you present yourself to others
          and the first impressions you make. It&apos;s the mask you wear in public.
        </div>
      </div>

      {/* Planetary Placements section */}
      <div className={styles.explanationContent}>
        <h3>Planetary Placements</h3>
        <ul className={styles.planetList}>
          {Object.entries(chartData.planets)
            .filter(([planet]) => planet !== 'sun' && planet !== 'moon')
            .map(([planet, position]) => {
              const descriptions: Record<Exclude<keyof PlanetaryData, 'sun' | 'moon'>, string> = {
                mars: "shows how you assert yourself, your energy levels, and how you pursue your desires",
                venus: "influences your approach to love, beauty, pleasure, and material values",
                saturn: "indicates areas where you face challenges, learn discipline, and develop maturity",
                jupiter: "shows where you find expansion, good fortune, and philosophical growth",
                mercury: "reveals your communication style, learning approach, and thought patterns"
              };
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

      {/* Aspects Explanation */}
      <div className={styles.explanationContent}>
        <h3>Key Aspects</h3>
        <p>
          The aspects between planets reveal how they interact and influence your life:
        </p>
        <ul className={styles.aspectsList}>
          <li>
            <strong>Conjunction</strong>: Planets close together in the chart, merging their energies.
          </li>
          <li>
            <strong>Sextile (60°)</strong>: Harmonious opportunities and natural talent.
          </li>
          <li>
            <strong>Square (90°)</strong>: Dynamic tension that encourages growth through challenges.
          </li>
          <li>
            <strong>Trine (120°)</strong>: Smooth flow of energy and innate abilities.
          </li>
          <li>
            <strong>Opposition (180°)</strong>: A polarizing influence that requires balance.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ChartExplanationSection;
