// tours/LandingPageTour.ts
import { TourStep } from '@/app/types';

// Define tour steps for the landing page
export const readingCanvasTourSteps: TourStep[] = [
  {
    element: '.add-cards',
    title: "Reveal Next Card",
    description: 'In a reading, this button would add another card to the spread. Sometimes more than one card can be added at a time.',
  },
  {
      element: ".skip-ahead",
      title: "Reveal All",
      description: 'In a reading, this button would add the rest of the undrawn cards to the spread.',
  },
  {
      element: ".get-interpretation",
      title: "Interpret",
      description: 'This uses the cards drawn in your spread to come up with an interpretation tailored to you. In most cases, this completes the reading.',
  },
  {
      element: ".close-reading",
      title: "Close Reading",
      description: 'This closes the reading and returns you to the landing page for that reading type.',
  },
  {
    element: '.cost-badge',
    title: "Cost Badge",
    description: 'These badges show the cost of the action in Cloud Coins (cc). If you have enough coins, the badge will be gold. Otherwise, the badge will be red.',
  },
  {
    element: ".deck",
    title: "Draw Deck",
    description: 'Some spreads show the deck that cards are drawn from.',
  },
  {
    element: ".drawn-card",
    title: "Drawn Card",
    description: 'Face-up cards are part of your reading. Some readings will also include a note about the meaning of a card&apos;s position.',
  },
  {
    element: ".placeholder-card",
    title: "Placeholder",
    description: 'Many spreads use the card back image to show placeholders where the drawn cards will go.',
  },
  {    
      element: ".interpretation-component",
      title: "Interpretation",
      description: 'The interpretation shows up like this once it is returned from our interpreter. The interpretation process takes several seconds to complete, so please be patient.',
  },
];

// Key for local storage to manage tour visibility
export const tourKey = 'readingTour';
