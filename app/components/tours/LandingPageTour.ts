// tours/LandingPageTour.ts
import { Step } from 'react-joyride';

// Tour steps should include: 
/*
1. Logo: Welcome to Atmospheric Arcana Tarot
2. Daily Outlook: Get your Daily Outlook here each day
3. Collective: The collective forecast center updates each day with guidance for all
4. Market: The Tarot Reading Market is where you can find a variety of spreads
5. Journey: Lots of information at your fingertips
6. Cloud Coins: your in-app currency, though many features are free!
7. Menu: Access the menu for more options
8: Header logo: Return here any time with this!
*/

const tourSteps: Step[] = [
  {
    target: '.logo-center',
    content: 'Welcome to Atmospheric Arcana Tarot!',
  },
  {
    target: '.enter-btn-img',
    content: 'Get your Daily Outlook here!',
  },
  {
    target: '.community-link',
    content: 'The collective forecast center updates each day with guidance for all!',
  },
  {
    target: '.market-link',
    content: 'Welcome to the Tarot Reading Market!',
  },
  {
    target: '.journey-link',
    content: 'Lots of information at your fingertips!',
  },
  {
    target: '.cloud-coins',
    content: 'Your in-app currency, though many features are free!',
  },
  {
    target: '.menu',
    content: 'Access the menu for more options!',
  },
  {
    target: '.header-logo',
    content: 'Return here any time with this!',
  },
];

export default tourSteps;
