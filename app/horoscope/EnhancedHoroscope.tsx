// app/horoscope/EnhancedHoroscope.tsx
import React, { useState, useEffect } from 'react';
import styles from './HoroscopePage.module.css';
import CreateAccountButton from '../components/CreateAccountButton';

interface ZodiacSign {
  sign: string;
  symbol: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  dates: string;
}

interface EnhancedHoroscopeProps {
  userSign: string;
  currentSign: string;
  horoscope: string;
  onSignSelect: (sign: string) => Promise<void>;
  isMobile: boolean;
  isLoggedIn?: boolean;
}

const zodiacSigns: ZodiacSign[] = [
  { sign: 'Aries', symbol: '♈︎', element: 'Fire', dates: 'Mar 21 - Apr 19' },
  { sign: 'Taurus', symbol: '♉︎', element: 'Earth', dates: 'Apr 20 - May 20' },
  { sign: 'Gemini', symbol: '♊︎', element: 'Air', dates: 'May 21 - Jun 20' },
  { sign: 'Cancer', symbol: '♋︎', element: 'Water', dates: 'Jun 21 - Jul 22' },
  { sign: 'Leo', symbol: '♌︎', element: 'Fire', dates: 'Jul 23 - Aug 22' },
  { sign: 'Virgo', symbol: '♍︎', element: 'Earth', dates: 'Aug 23 - Sep 22' },
  { sign: 'Libra', symbol: '♎︎', element: 'Air', dates: 'Sep 23 - Oct 22' },
  { sign: 'Scorpio', symbol: '♏︎', element: 'Water', dates: 'Oct 23 - Nov 21' },
  { sign: 'Sagittarius', symbol: '♐︎', element: 'Fire', dates: 'Nov 22 - Dec 21' },
  { sign: 'Capricorn', symbol: '♑︎', element: 'Earth', dates: 'Dec 22 - Jan 19' },
  { sign: 'Aquarius', symbol: '♒︎', element: 'Air', dates: 'Jan 20 - Feb 18' },
  { sign: 'Pisces', symbol: '♓︎', element: 'Water', dates: 'Feb 19 - Mar 20' }
];

  const EnhancedHoroscope: React.FC<EnhancedHoroscopeProps> = ({
    userSign,
    currentSign,
    horoscope,
    onSignSelect,
    isMobile,
    isLoggedIn = false
  }) => {
  const [showAll, setShowAll] = useState<boolean>(!isMobile);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedSign, setSelectedSign] = useState<string>(currentSign);

  const isViewingOtherSign = currentSign !== userSign;

  useEffect(() => {
    if (!isMobile) {
      setShowAll(true);
    }
  }, [isMobile]);

  const handleSignChange = async (sign: string): Promise<void> => {
    setSelectedSign(sign);
    setIsLoading(true);
    await onSignSelect(sign);
    setIsLoading(false);
  };

  const currentSignData = zodiacSigns.find(z => z.sign === currentSign) || zodiacSigns[0];

    const navigateSign = async (direction: 'next' | 'prev'): Promise<void> => {
      const currentIndex = zodiacSigns.findIndex(z => z.sign === currentSign);
      const newIndex = direction === 'next'
        ? (currentIndex + 1) % zodiacSigns.length
        : (currentIndex - 1 + zodiacSigns.length) % zodiacSigns.length;
      await onSignSelect(zodiacSigns[newIndex].sign);
    };
    
    return (
    <div className={`${styles.contentContainer} ${isMobile ? styles.mobileContainer : ''}`}>
      <div className={styles.pageBackground} />
      {isLoggedIn ? (
        <div className={styles.mainContent}>
        <div className={`${styles.currentSign} ${styles[`element${currentSignData.element}`]}`}>
          <span className={styles.signSymbol}>{currentSignData.symbol}</span>
          
          <div className={styles.signHeader}>
            <span className={styles.headerSymbol}>{currentSignData.symbol}</span>
            <div>
              <h2>{currentSignData.sign}</h2>
              <p className={styles.signDates}>{currentSignData.dates}</p>
            </div>
          </div>
          
          {isLoading ? (
            <div className={styles.loadingPulse} />
          ) : (
            <div className={styles.horoscopeContent}>
              <p className={styles.horoscopeText}>{horoscope}</p>
              {isViewingOtherSign && (
                <button onClick={() => handleSignChange(userSign)} className={styles.backToMySign}>
                    Back to {userSign}
                </button>
              )}
              <p className={styles.elementTag}>
                {currentSignData.element} Sign • Daily Horoscope
              </p>
            </div>
          )}
          </div>

        {isMobile ? (
          <div className={styles.signSelector} onClick={() => setShowAll(!showAll)}>
            <div className={styles.selectorHeader}>
              <span>View Other Signs</span>
              <span className={styles.arrow} style={{ transform: showAll ? 'rotate(180deg)' : 'none' }}>↓</span>
            </div>
            
            {showAll && (
              <div className={styles.signGrid}>
                {zodiacSigns.map((zodiac) => (
                  <button
                    key={zodiac.sign}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSignChange(zodiac.sign);
                    }}
                    className={`${styles.signCard} ${zodiac.sign === selectedSign ? styles.active : ''} ${styles[`element${zodiac.element}`]}`}
                  >
                    <div className={styles.signCardContent}>
                      <span className={styles.signCardSymbol}>{zodiac.symbol}</span>
                      <div className={styles.signCardInfo}>
                        <h3 className={styles.signCardTitle}>{zodiac.sign}</h3>
                        <p className={styles.signCardElement}>{zodiac.element}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className={styles.signGrid}>
            {zodiacSigns.map((zodiac) => (
              <button
                key={zodiac.sign}
                onClick={() => handleSignChange(zodiac.sign)}
                className={`${styles.signCard} ${zodiac.sign === selectedSign ? styles.active : ''} ${styles[`element${zodiac.element}`]}`}
              >
                <div className={styles.signCardContent}>
                  <span className={styles.signCardSymbol}>{zodiac.symbol}</span>
                  <div className={styles.signCardInfo}>
                    <h3 className={styles.signCardTitle}>{zodiac.sign}</h3>
                    <p className={styles.signCardElement}>{zodiac.element}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        <div className={styles.navigationControls}>
          <button 
            className={styles.navButton} 
            onClick={() => navigateSign('prev')}
            aria-label="Previous sign"
          >
            ←
          </button>
          <button 
            className={styles.navButton} 
            onClick={() => navigateSign('next')}
            aria-label="Next sign"
          >
            →
          </button>
        </div>
        </div>
      ) : (
        // New visitor experience
        <div className={styles.visitorContent}>
          <div className={styles.sampleHoroscope}>
            <h2>Daily Horoscope Preview</h2>
            <p>{horoscope?.substring(0, 150) || 'nothing to show'}...</p>
            <div className={styles.centerMe}>
              <CreateAccountButton />
            </div>
          </div>
          <div className={styles.signPreview}>
            {/* Show limited sign selection */}
            {zodiacSigns.slice(0, 4).map((zodiac) => (
              <button
                key={zodiac.sign}
                onClick={() => handleSignChange(zodiac.sign)}
                className={styles.previewSignCard}
              >
                <span>{zodiac.symbol}</span>
                <span>{zodiac.sign}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default EnhancedHoroscope;
