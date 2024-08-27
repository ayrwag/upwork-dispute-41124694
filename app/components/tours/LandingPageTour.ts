// tours/LandingPageTour.ts
import { TourStep } from '@/app/types';

// Define tour steps for the landing page
export const landingPageTourSteps: TourStep[] = [
  {
    element: "#landingtitle",
    title: "Welcome",
    description: "Welcome to Atmospheric Arcana Tarot!<br />Use the buttons or arrow keys to navigate the tour, or escape to exit.",
  },
  {
      element: "#landingsubtitle",
      title: "New Path",
      description: "Tarot insight today, and insights over time!",
  },
  {
      element: "#dailyoutlookbutton",
      title: "Daily Outlook",
      description: "Start by getting your free Daily Outlook here!",
  },
  {
      element: "#tocommunity",
      title: "Collective Forecast",
      description: "A daily collective card interpretation to guide and inspire.",
  },
  {
      element: "#tofun",
      title: "Fun",
      description: "Quizzes and other Tarot- and weather-themed diversions!",
  },
  {
      element: "#tomarket",
      title: "Marketplace",
      description: "The Tarot Reading Market is where you can get a number of different spreads!",
  },
  {
      element: "#toexplore",
      title: "Explore Tarot",
      description: "Great introduction to Tarot, and what we offer on this site!",
  },
  {
      element: "#tojourney",
      title: "My Journey",
      description: "Your readings, analytics, membership, and activity - lots of information at your fingertips!",
  },
  {
      element: "#headerarea",
      title: "The status bar",
      side: 'bottom',
      description: "At the top of each page, the status bar, will help you navigate the site and make the most out of every visit!",
  },
];

// Key for local storage to manage tour visibility
export const tourKey = 'landingPageTour';
