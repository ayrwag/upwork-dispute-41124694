'use client';
import React, { useState, useEffect } from 'react';
import PubLayout from '../components/PubLayout';
import TourStartComponent from '../components/TourStartComponent';
import CustomButton from '../components/CustomButton';
import { readingCanvasTourSteps, tourKey } from '../components/tours/ReadingCanvasTour';
import styles from './ReadingTour.module.css';
import TwoCardsIcon from '../../public/icons/two_cards_sm.svg';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import ReadingInterpretationComponent from '../components/readingcomponents/ReadingInterpretationComponent';
import { useUserStore } from '../store/userStore';
import TopStatusBar from '../components/TopStatusBar';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';
import CostBadgeComponent from '../components/readingcomponents/CostBadgeComponent';

const ReadingTourPage: React.FC = () => {
    const router = useRouter();
    const user = useUserStore((state) => state.user);
    const [ isLoading, setIsLoading ] = useState<boolean>(true);

    useEffect(() => {
        setIsLoading(false);
    }, []);

    const handleDummyAction = (display: string) => alert(`${display} Click the Tour button on the right to walk through each element in the reading.`);

    if (isLoading) {
        return null;
    }

  return (
    <PubLayout>
      <BreadcrumbComponent location="Reading Tour" />
      {user ? (
        <TopStatusBar />
      ) : (
        <>
          <div className={styles.statusbar}>
            <LogoComponent />
          </div>
          <div 
            className="flex fixed text-white items-center" 
            style={{ right: 35, top: 24, zIndex: 20 }}
          >
            <LoginOrSignup />
          </div>
        </>
      )}
      <div className={styles.contentContainer}>
        <div className={styles.content}>
          <h1 className={styles.content}>Reading Tour</h1>
          <p className={styles.content}>When you begin a new reading, you will see an interface that includes some or all of the elements below. 
            Familiarize yourself with these and you will be navigating your readings easily in no time!<br />
            The buttons will help you navigate through the reading, and the images show you what cards you drew.<br />
            Click on an element to learn how it is used, or use the Tour button on the right to walk through descriptions of each element.</p>
          <TourStartComponent tourSteps={readingCanvasTourSteps} tourKey={tourKey} />
          <div className={styles.gridContainer}>
            <CustomButton
              overrideStyles={{ gridColumn: '1 / 2', gridRow: '1' }}
              type="step"
              onClick={() => handleDummyAction('In a reading, this button would add another card to the spread. Sometimes more than one card can be added at a time.') }
              iconSrc={TwoCardsIcon}
              iconAlt="Add a card"
              buttonText="Add A Card"
            >
              <div className='add-cards' style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none' }}></div>
            </CustomButton>
            <CustomButton
              overrideStyles={{ gridColumn: '2 / 3', gridRow: '1' }}
              type="step"
              onClick={() => handleDummyAction('In a reading, this button would add the rest of the undrawn cards to the spread.') }
              iconSrc={TwoCardsIcon}
              iconAlt="Skip Ahead"
              buttonText="Skip Ahead"
            >
              <div className='skip-ahead' style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none' }}></div>
            </CustomButton>
            <CustomButton
              overrideStyles={{ gridColumn: '3 / 4', gridRow: '1' }}
              type="action"
              onClick={() => handleDummyAction('This uses the cards drawn in your spread to come up with an interpretation tailored to you. In most cases, this completes the reading.') }
              buttonText="Get Interpretation"
            >
              <div className='get-interpretation' style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none' }}></div>
            </CustomButton>
            <CustomButton
              overrideStyles={{ gridColumn: '4 / 5', gridRow: '1' }}
              type="submit"
              onClick={() => handleDummyAction('This closes the reading and returns you to the landing page for that reading type.') }
              buttonText="Close Reading"
            >
              <div className='close-reading' style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none' }}></div>
            </CustomButton>

            <div 
              className='cost-badge' 
              style={{ gridColumn: '5 / 5', gridRow: '1' }} 
              onClick={() => handleDummyAction('These badges show the cost of the action in Cloud Coins (cc). If you have enough coins, the badge will be gold. Otherwise, the badge will be red.') }>
              <CostBadgeComponent cost={3} coins={7} />
              <CostBadgeComponent cost={3} coins={2} />
            </div>
          
            <div style={{ gridColumn: '1 / 2', gridRow: '2 / 4', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: 220, height: 300, pointerEvents: 'none' }}>
            <Image
              className='deck'
              src="/decks/riderwaite/cardback.png"
              alt="Card Back"
              width={180}
              height={300}
              style={{ position: 'absolute', top: 0, left: 0, zIndex: 10000 }}
              onClick={() => handleDummyAction('Some spreads show the deck that cards are drawn from.') }
            />
            <Image
              src="/decks/cardstack.png"
              alt="Card Stack"
              width={190}
              height={310}
              style={{ position: 'absolute', top: 0, left: 0, zIndex: 20 }}
            />
            </div>
            </div>

            <div style={{ gridColumn: '2 / 3', gridRow: '2 / 4', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: 200, height: 300, pointerEvents: 'none' }}>
            <Image
              className='drawn-card' 
              src="/decks/riderwaite/cups02.jpg"
              alt="Two of Cups"
              width={180}
              height={300}
              style={{ position: 'absolute', top: 0, left: 0 }}
              onClick={() => handleDummyAction('Face-up cards are part of your reading. Some readings will also include a note about the meaning of a card&apos;s position.') }
            />
            </div>
            </div>

            <div style={{ gridColumn: '3 / 4', gridRow: '2 / 4', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: 200, height: 300, pointerEvents: 'none' }}>
            <Image
              className='placeholder-card' 
              src="/decks/riderwaite/cardback.png"
              alt="Placeholder Card Back"
              width={180}
              height={300}
              style={{ position: 'absolute', top: 0, left: 0 }}
              onClick={() => handleDummyAction('Many spreads use the card back image to show placeholders where the drawn cards will go.') }
            />
            </div>
            </div>

            <div 
              className={styles.interpretation} 
              style={{ gridColumn: '4 / 5', gridRow: '2 / 4', position: 'relative' }}
              onClick={() => handleDummyAction('The interpretation shows up like this once it is returned from our interpreter. The interpretation process takes several seconds to complete, so please be patient.') }
            >
              <div className='interpretation-component' style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none' }} />
              <ReadingInterpretationComponent output="This is the interpretation" />
            </div>
          </div>
        </div>
      </div>
      <CustomButton type='close' onClick={() => router.back()}>Close</CustomButton>
    </PubLayout>
  );
};

export default ReadingTourPage;
