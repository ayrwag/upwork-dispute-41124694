// app/components/NatalChart.tsx
const PLANET_SPACING = 30;
import React, { useState } from 'react';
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

export interface NatalChartData {
    sunsign: string;
    moonsign: string;
    ascendantsign: string;
    planets: PlanetaryData;
    interpretation?: string;
}

interface NatalChartProps {
    data: NatalChartData;
    isPolling?: boolean;
    pollFailed?: boolean;
}

type HighlightType = keyof PlanetaryData | 'ascendant';

const formatDegrees = (longitude: number): string => {
    // Get position within the sign (0-29 degrees)
    const totalDegrees = longitude % 30;
    const degrees = Math.floor(totalDegrees);
    const minutes = Math.floor((totalDegrees - degrees) * 60);
    return `${degrees}°${minutes.toString().padStart(2, '0')}'`;
};

const NatalChart: React.FC<NatalChartProps> = ({ data, isPolling = false, pollFailed = false }) => {
    const [highlightedPlanet, setHighlightedPlanet] = useState<HighlightType | null>(null);
    const [highlightedAspect, setHighlightedAspect] = useState<string | null>(null);

    const RADIUS = 150;
    const CENTER = RADIUS + 50;
    const CHART_SIZE = (RADIUS + 50) * 2;

    const getPointOnCircle = (degrees: number, radius: number): { x: number; y: number } => {
        const radians = (degrees - 90) * (Math.PI / 180);
        return {
            x: CENTER + radius * Math.cos(radians),
            y: CENTER + radius * Math.sin(radians)
        };
    };

    const getHouseLines = (): JSX.Element[] => {
        const lines: JSX.Element[] = [];
        for (let i = 0; i < 12; i++) {
            const angle = i * 30;
            const start = getPointOnCircle(angle, RADIUS);
            const end = getPointOnCircle(angle, RADIUS - 40);
            lines.push(
                <line
                    key={`house-${i}`}
                    x1={start.x}
                    y1={start.y}
                    x2={end.x}
                    y2={end.y}
                    stroke="black"
                    strokeWidth="1"
                />
            );
        }
        return lines;
    };

    const zodiacSymbols: string[] = [
        '♈︎', '♉︎', '♊︎', '♋︎', '♌︎', '♍︎', '♎︎', '♏︎', '♐︎', '♑︎', '♒︎', '♓︎'
    ];

    const getZodiacSymbols = (): JSX.Element[] => {
        return zodiacSymbols.map((symbol, i) => {
            const point = getPointOnCircle(i * 30 + 15, RADIUS + 25);
            const colors = [
                '#F26462', '#FF7E56', '#FFB03A', '#FFD03C', '#FBE74A', '#A6D177',
                '#75C378', '#3BAFA4', '#2E82D8', '#2E83D6', '#8B67C7', '#B259C3'
            ];
            
            return (
                <g key={`zodiac-${i}`}>
                    <circle 
                        cx={point.x} 
                        cy={point.y} 
                        r="14"
                        fill={colors[i]}
                        filter="url(#glow)"
                    />
                    <text
                        x={point.x}
                        y={point.y}
                        fontSize="15"
                        fill="white"
                        textAnchor="middle"
                        dominantBaseline="middle"
                    >
                        {symbol}
                    </text>
                </g>
            );
        });
    };

    const planetColors: Record<keyof PlanetaryData, string> = {
        sun: 'accent-color-red',
        moon: 'accent-color-blue',
        mercury: 'black',
        venus: 'accent-color-blue',
        mars: 'accent-color-red',
        jupiter: 'black',
        saturn: 'black',
    };

    const planetSymbols: Record<keyof PlanetaryData, string> = {
        sun: '☉',
        moon: '☽',
        mercury: '☿',
        venus: '♀',
        mars: '♂',
        jupiter: '♃',
        saturn: '♄'
    };
  
    const zodiacToLongitude = (sign: string): number => {
        const signs = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 
                      'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'];
        const index = signs.findIndex(s => s.toLowerCase() === sign.toLowerCase());
        return index >= 0 ? index * 30 : 0;
    };

    const getPlanetSymbols = (): JSX.Element[] => {
        const symbols = Object.entries(data.planets).map(([planet, position]) => {
            const planetKey = planet as keyof PlanetaryData;
            const point = getPointOnCircle(position.longitude, RADIUS - 60);
            const textRadius = position.longitude <= 180 ? RADIUS - 35 : RADIUS - 7;
            const textPoint = getPointOnCircle(position.longitude, textRadius);
            const isHighlighted = planetKey === highlightedPlanet;
            
            const angle = position.longitude;
            const rotation = angle <= 180 ? angle - 90 : angle + 90;
        
            return (
                <g key={`planet-${planet}`}>
                    <text
                        x={point.x}
                        y={point.y}
                        fontSize={isHighlighted ? '20' : '16'}
                        fill={`var(--${planetColors[planetKey]})`}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className={`${styles.planetSymbolSvg} ${isHighlighted ? styles.highlighted : ''}`}
                    >
                        {planetSymbols[planetKey]}
                    </text>
                    
                    <g transform={`translate(${textPoint.x}, ${textPoint.y}) rotate(${rotation})`}>
                        <text
                            x="0"
                            y="0"
                            fontSize="10"
                            fill={`var(--${planetColors[planetKey]})`}
                            textAnchor="start"
                            dominantBaseline="middle"
                            className={styles.degreeText}
                        >
                            {formatDegrees(position.longitude)}
                        </text>
                    </g>
                </g>
            );
        });
    
        const ascLongitude = zodiacToLongitude(data.ascendantsign);
        const ascPoint = getPointOnCircle(ascLongitude, RADIUS - 60);
        symbols.push(
            <text
                key="ascendant"
                x={ascPoint.x}
                y={ascPoint.y}
                fontSize={highlightedPlanet === 'ascendant' ? '20' : '16'}
                fill="var(--accent-color-blue)"
                textAnchor="middle"
                dominantBaseline="middle"
                className={`${styles.planetSymbolSvg} ${highlightedPlanet === 'ascendant' ? styles.highlighted : ''}`}
            >
                ↑
            </text>
        );
    
        return symbols;
    };
      
    const aspectColors: Record<string, string> = {
        sextile: 'accent-color-blue',
        square: 'accent-color-red',
        trine: 'accent-color-green',
        opposition: 'accent-color-red',
    };
  
    const getAspectLines = (): JSX.Element[] => {
        const aspects: JSX.Element[] = [];
        const planets = Object.entries(data.planets);
    
        for (let i = 0; i < planets.length; i++) {
            for (let j = i + 1; j < planets.length; j++) {
                const [planet1, pos1] = planets[i];
                const [planet2, pos2] = planets[j];
        
                const angle = Math.abs(pos1.longitude - pos2.longitude);
                const point1 = getPointOnCircle(pos1.longitude, RADIUS - 60);
                const point2 = getPointOnCircle(pos2.longitude, RADIUS - 60);
        
                let stroke: string | undefined;
                let aspectType: string | undefined;
                if (Math.abs(angle - 60) < 8) {
                    stroke = 'blue';
                    aspectType = 'sextile';
                }
                else if (Math.abs(angle - 90) < 8) {
                    stroke = 'red';
                    aspectType = 'square';
                }
                else if (Math.abs(angle - 120) < 8) {
                    stroke = 'green';
                    aspectType = 'trine';
                }
                else if (Math.abs(angle - 180) < 8) {
                    stroke = 'red';
                    aspectType = 'opposition';
                }
        
                if (stroke && aspectType) {
                    aspects.push(
                        <line
                            key={`aspect-${planet1}-${planet2}`}
                            x1={point1.x}
                            y1={point1.y}
                            x2={point2.x}
                            y2={point2.y} 
                            stroke={`var(--${aspectColors[aspectType]})`}
                            className={`${styles.aspectLineSvg} ${highlightedAspect === aspectType ? styles.highlighted : ''}`}
                        />
                    );
                }
            }
        }
        return aspects;
    };

    // Helper to strip any <html> tags.
    const sanitizeInterpretation = (html: string): string => {
        return html.replace(/<html>/gi, '').replace(/<\/html>/gi, '');
    };

    return (
        <div className={styles.container}>
            <div className={styles.mainContent}>
                <div className={styles.chartArea}>
                    <svg 
                        viewBox={`0 0 ${CHART_SIZE} ${CHART_SIZE}`}
                        className="w-full max-w-xl mx-auto"
                    >
                    <defs>
                        <filter id="glow">
                            <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
                            <feMerge>
                                <feMergeNode in="coloredBlur"/>
                                <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                        </filter>
                    </defs>
                        <circle
                            cx={CENTER}
                            cy={CENTER}
                            r={RADIUS}
                            fill="none"
                            stroke="black"
                            strokeWidth="2"
                        />
                        <circle
                            cx={CENTER}
                            cy={CENTER}
                            r={RADIUS - 40}
                            fill="none"
                            stroke="black"
                            strokeWidth="1"
                        />
                        {getHouseLines()}
                        {getZodiacSymbols()}
                        {getAspectLines()}
                        {getPlanetSymbols()}
                    </svg>
                </div>

                <div className={styles.legendArea}>
                    <div className={styles.legendBox}>
                        <h3 className={styles.placementsTitle}>Your Planetary Placements</h3>
                        {[
                            { key: 'sun', symbol: '☉', label: 'Sun Sign', value: data.sunsign },
                            { key: 'moon', symbol: '☽', label: 'Moon Sign', value: data.moonsign },
                            { key: 'ascendant', symbol: '↑', label: 'Ascending Sign', value: data.ascendantsign }
                        ].map(({ key, symbol, label, value }) => (
                            <div 
                                key={key}
                                className={`${styles.placement} ${highlightedPlanet === key ? styles.highlighted : ''}`}
                                onMouseEnter={() => setHighlightedPlanet(key as HighlightType)}
                                onMouseLeave={() => setHighlightedPlanet(null)}
                            >
                                <span className={styles.placementSymbol}>{symbol}</span>
                                <span>{label}: {value}</span>
                            </div>
                        ))}

                        <h3 className={styles.legendTitle}>Planets</h3>
                        {Object.entries(data.planets)
                            .filter(([planet]) => planet !== 'sun' && planet !== 'moon')
                            .map(([planet]) => {
                                const planetKey = planet as keyof PlanetaryData;
                                return (
                                    <div 
                                        key={planet}
                                        className={`${styles.planetItem} ${highlightedPlanet === planetKey ? styles.highlighted : ''}`}
                                        onMouseEnter={() => setHighlightedPlanet(planetKey)}
                                        onMouseLeave={() => setHighlightedPlanet(null)}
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
                                onMouseEnter={() => setHighlightedAspect(aspect.type)}
                                onMouseLeave={() => setHighlightedAspect(null)}
                            >
                                <div
                                    className={styles.aspectSample}
                                    style={{ background: `var(--${aspectColors[aspect.type]})` }}
                                />
                                <span className={styles.aspectText}>{aspect.desc}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className={styles.detailedExplanation}>
                <h2 className={styles.explanationTitle}>Your Natal Chart Explained</h2>
                {data.interpretation ? (
                    <div
                      dangerouslySetInnerHTML={{
                        __html: sanitizeInterpretation(data.interpretation)
                      }}
                    />
                ) : isPolling ? (
                    <div className={styles.spinner}></div>
                ) : pollFailed ? (
                    <div>
                      The interpretation is not available now. Please return to this page again later.
                    </div>
                ) : null}
                
                <div className={styles.readingSection}>
                    <h3>How to Read Your Chart</h3>
                    <p>
                        The combination of your Sun, Moon, and Ascending signs provides the foundation of your personality. 
                        The planets and their aspects add layers of complexity, revealing your strengths, challenges, and areas of focus.
                    </p>
                    <p>
                        Use this chart as a tool for self-reflection and understanding your unique journey in life.
                    </p>
                    <p style={{ fontStyle: 'italic' }}>
                        (If you just generated your chart, the interpretation may take a moment to appear.)
                    </p>
                </div>
                <div className={styles.signSection}>
                    Your <strong>Sun Sign</strong> (<span className={styles.signName}>{data.sunsign}</span>) represents 
                    your core self, individuality, and essence. It is the center of your personality and indicates 
                    your purpose in life.
                </div>
                <div className={styles.signSection}>
                    Your <strong>Moon Sign</strong> (<span className={styles.signName}>{data.moonsign}</span>) governs 
                    your emotional world, instincts, and how you react internally. It reflects your inner emotional 
                    needs and subconscious habits.
                </div>
                <div className={styles.signSection}>
                    Your <strong>Ascending Sign</strong> (<span className={styles.signName}>{data.ascendantsign}</span>) describes 
                    how you present yourself to others, your outward behavior, and the first impressions you make on 
                    the world.
                </div>
                <div className={styles.planetaryPlacements}>
                   <h3>Planetary Placements</h3>
                   <ul className={styles.planetList}>
                   {Object.entries(data.planets)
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
                                   <span className={styles.coordinates}>
                                       Located at latitude {position.latitude.toFixed(2)}° 
                                       and longitude {position.longitude.toFixed(2)}°.
                                   </span>{' '}
                                   This placement {descriptions[planetKey]}.
                               </li>
                           );
                       })}
                   </ul>
                   <div className={styles.aspectsSection}>
                       <h3>Key Aspects</h3>
                       <p>
                           The aspects between planets reveal how they interact and influence your life. For example:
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
           </div>
       </div>
   );
};
 
export default NatalChart;
