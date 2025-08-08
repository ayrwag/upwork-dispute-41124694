// HoroscopeDisplay.tsx
import React, { useEffect, useMemo, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import styles from './HoroscopeDisplay.module.css';
import { useUserStore } from '@/app/store/userStore';
import { useAuthConfig } from '@/app/hooks/useAuthConfig';
import PersonalizedHoroscope from '../components/horoscopecomponents/PersonalizedHoroscopeComponent';

type TimeframeType = 'daily' | 'weekly' | 'monthly' | 'seasonal' | 'annual';

interface ZodiacSign {
  sign: string;
  symbol: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  dates: string;
}

interface Timeframe {
  id: TimeframeType;
  label: string;
}

interface GeneralHoroscopeContent {
  horoscopedate: string;
  [key: string]: string;
}

interface MemberHoroscopeContent {
  memberhoroscopeid: number;
  userid: number;
  horoscopetypeid: number;
  content: string;
  summary: string;
  horoscopedate: string;
  keywords: string | null;
  location: string | null;
  timeframe: string | null;
  createdAt: string;
  updatedAt: string;
}

interface HoroscopeTimeframes {
  daily: GeneralHoroscopeContent;
  weekly: GeneralHoroscopeContent;
  monthly: GeneralHoroscopeContent;
  seasonal: GeneralHoroscopeContent;
  annual: GeneralHoroscopeContent;
}

interface MemberTimeframes {
  daily?: MemberHoroscopeContent;
  weekly?: MemberHoroscopeContent;
  monthly?: MemberHoroscopeContent;
  seasonal?: MemberHoroscopeContent;
  annual?: MemberHoroscopeContent;
}

interface HoroscopeData {
  general: HoroscopeTimeframes;
  member?: MemberTimeframes;
}

interface HoroscopeDisplayProps {
  userSign: string;
  currentSign: string;
  horoscopeData: HoroscopeData;
  onSignSelect: (sign: string) => void;
  isMobile: boolean;
  isLoggedIn: boolean;
  onHoroscopeRequest: () => Promise<void>;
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

const timeframes: Timeframe[] = [
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'seasonal', label: 'Seasonal' },
  { id: 'annual', label: 'Annual' }
];

const elementColors: Record<ZodiacSign['element'], string> = {
  Fire: '#FF6B6B',
  Earth: '#6B8E23',
  Air: '#87CEEB',
  Water: '#4682B4'
};

const HoroscopeDisplay: React.FC<HoroscopeDisplayProps> = ({ 
  userSign,
  currentSign,
  horoscopeData,
  onSignSelect,
  isMobile,
  isLoggedIn,
  onHoroscopeRequest
}) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<TimeframeType>('daily');
  const [userPrefersPersonalized, setUserPrefersPersonalized] = useState<boolean | null>(null);
  const [viewedOtherSign, setViewedOtherSign] = useState<boolean>(false);
  const token = useAuthConfig();
  const isMember = useUserStore(state => state.user?.roleName === 'Member');

  useEffect(() => {
    const isUserSign = currentSign?.toLowerCase() === userSign?.toLowerCase();
    if (!isUserSign) {
      setViewedOtherSign(true);
      return;
    }
    if (viewedOtherSign && isUserSign) {
      setUserPrefersPersonalized(false);
      setViewedOtherSign(false);
    }
  }, [currentSign, userSign, viewedOtherSign]);

  const hasPersonalizedContent = useMemo(
    () => Boolean(isLoggedIn && horoscopeData?.member?.[selectedTimeframe]),
    [isLoggedIn, horoscopeData, selectedTimeframe]
  );

  const isPersonalized = useMemo(() => {
    if (userPrefersPersonalized === null) return hasPersonalizedContent;
    return userPrefersPersonalized;
  }, [userPrefersPersonalized, hasPersonalizedContent]);

  useEffect(() => {
    if (!Boolean(isLoggedIn && horoscopeData?.member?.[selectedTimeframe])) {
      setUserPrefersPersonalized(false);
    }
  }, [selectedTimeframe, horoscopeData, isLoggedIn]);

  const formatTimeframeDate = (dateString: string, timeframe: TimeframeType): string => {
    const date = new Date(dateString + 'T12:00:00');

    switch (timeframe) {
      case 'annual':
        return `${date.getFullYear()}`;
      case 'seasonal': {
        const seasons: Record<number, string> = {
          2: 'Spring',
          5: 'Summer',
          8: 'Fall',
          11: 'Winter'
        };
        const month = date.getMonth();
        const nearestSeasonMonth = Object.keys(seasons)
          .map(Number)
          .reduce((prev, curr) => 
            Math.abs(month - prev) > Math.abs(month - curr) ? curr : prev
          );
        
        return `${seasons[nearestSeasonMonth]} ${date.getFullYear()}`;
      }
      case 'monthly':
        return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      case 'weekly':
        return 'This Week';
      case 'daily':
        return date.toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric'
        });
      default:
        return date.toLocaleDateString('en-US');
    }
  };

  const getHoroscopeContent = () => {
    const source = isLoggedIn && horoscopeData.member ? 'member' : 'general';
    
    if (source === 'member' && horoscopeData.member) {
      const memberData = horoscopeData.member[selectedTimeframe];
      if (memberData) {
        return {
          content: memberData.content,
          summary: memberData.summary,
          date: memberData.horoscopedate,
          personalizedContent: memberData.content,
          generalContent: horoscopeData.general[selectedTimeframe][currentSign.toLowerCase()]
        };
      }
    }

    const generalData = horoscopeData.general[selectedTimeframe];
    return {
      content: generalData[currentSign.toLowerCase()] || '',
      summary: generalData[`${currentSign.toLowerCase()}summary`] || '',
      date: generalData.horoscopedate,
      personalizedContent: null,
      generalContent: generalData[currentSign.toLowerCase()]
    };
  };

  const handleRequestSubmit = async () => {
    await onHoroscopeRequest();
  };

  const { date, personalizedContent, generalContent } = getHoroscopeContent();
  const currentZodiacSign = zodiacSigns.find(s => s.sign.toLowerCase() === currentSign.toLowerCase());

  return (
    <div className={styles.horoscopeContainer}>
      <div className={`${styles.zodiacGrid} ${isMobile ? styles.mobile : ''}`}>
        {zodiacSigns.map(({ sign, symbol, element }) => (
          <button
            key={sign}
            onClick={() => onSignSelect(sign)}
            className={`${styles.zodiacButton} ${currentSign.toLowerCase() === sign.toLowerCase() ? styles.active : ''} ${userSign.toLowerCase() === sign.toLowerCase() ? styles.userSign : ''}`}
            style={{
              '--element-color': elementColors[element],
              '--element-color-light': `${elementColors[element]}33`
            } as React.CSSProperties}
          >
            <span className={styles.zodiacSymbol}>{symbol}</span>
            <span className={styles.zodiacName}>{sign}</span>
          </button>
        ))}
      </div>

      {currentZodiacSign && (
        <div className={styles.horoscopeContent}>
          <Tabs.Root 
            value={selectedTimeframe} 
            onValueChange={(value) => {
              const tf = value as TimeframeType;
              setSelectedTimeframe(tf);
              if (!Boolean(isLoggedIn && horoscopeData?.member?.[tf])) {
                setUserPrefersPersonalized(false);
              }
            }}
          >
            <Tabs.List className={styles.timeframeTabs}>
              {timeframes.map((timeframe) => (
                <Tabs.Trigger
                  key={timeframe.id}
                  value={timeframe.id}
                  className={styles.timeframeTab}
                >
                  {timeframe.label}
                </Tabs.Trigger>
              ))}
            </Tabs.List>

            <Tabs.Content value={selectedTimeframe}>
              <div className={styles.horoscopeHeader}>
                <h2>{currentZodiacSign.sign} {currentZodiacSign.symbol}</h2>
                <div className={styles.horoscopeDates}>
                  <span 
                    className={styles.element} 
                    style={{ backgroundColor: elementColors[currentZodiacSign.element] }}
                  >
                    {currentZodiacSign.element}
                  </span>
                  <span>{currentZodiacSign.dates}</span>
                  <span className={styles.readingDate}>
                    Horoscope for {formatTimeframeDate(date, selectedTimeframe)}
                  </span>
                </div>
              </div>
                
              <PersonalizedHoroscope
                currentSign={currentSign}
                userSign={userSign}
                timeframe={selectedTimeframe}
                isPersonalized={isPersonalized}
                setIsPersonalized={setUserPrefersPersonalized}
                hasPersonalizedContent={hasPersonalizedContent}
                generalContent={generalContent}
                personalizedContent={personalizedContent}
                onRequestSubmit={handleRequestSubmit}
                token={token}
              />
            </Tabs.Content>
          </Tabs.Root>
        </div>
      )}
    </div>
  );
};

export default HoroscopeDisplay;
