import { Layout } from "../types";

// Sample Layout Object
export const sampleLayout: Layout = {
    layoutid: 1,
    name: 'Sample Layout',
    introduction: 'This is a sample introduction for a tarot layout.',
    mobileintroduction: 'Sample mobile introduction for the tarot layout.',
    description: `I couldn't find that reading. Here is a sample of what you might find on Atmospheric Arcana.`,
    thumbnail: 'samplethumb.png',
    isselectable: true,
    usercost: 10,
    membercost: 5,
    isdeleted: false,
    Placeholders: [],
    Stages: [
      {
        stageid: 1,
        layoutid: 1,
        name: 'Stage 1',
        description: 'Draw a card to reveal insights about your current situation.',
        mobiledescription: 'Draw a card to get insights.',
        sequence: 1,
        stagetype: 'draw',
        cardcount: 1,
        skipcount: 0,
        advancetext: 'Proceed to the next stage.',
        skiptext: 'Skip this stage.',
        interprettext: 'Interpret this card.',
        interpretationtype: 'default',
        isdeleted: false,
        StageCards: [
          {
            stagecardid: 1,
            stageid: 1,
            sequence: 1,
            tarotid: 1,
            uiid: 1,
            animationduration: 500,
            isdeleted: false,
            Animation: {
              animationid: 1,
              description: '',
              duration: 500,
              initial: {x:0,y:0,height:3,width:3},
            }
          }
        ],
        StagePlaceholders: [],
        StageCosts: []
      },
      {
        stageid: 2,
        layoutid: 1,
        name: 'Stage 2',
        description: 'Draw a card to reveal insights about your emotional state.',
        mobiledescription: 'Draw a card for emotional insights.',
        sequence: 2,
        stagetype: 'draw',
        cardcount: 1,
        skipcount: 0,
        advancetext: 'Proceed to the next stage.',
        skiptext: 'Skip this stage.',
        interprettext: 'Interpret this card.',
        interpretationtype: 'default',
        isdeleted: false,
        StageCards: [
          {
            stagecardid: 2,
            stageid: 2,
            sequence: 1,
            tarotid: 101,
            uiid: 2,
            animationduration: 500,
            isdeleted: false,
            Animation: {
                animationid: 1,
                description: '',
                duration: 500,
                initial: {x:0,y:0,height:3,width:3},
              }
            }
        ],
        StagePlaceholders: [],
        StageCosts: []
      },
      {
        stageid: 3,
        layoutid: 1,
        name: 'Stage 3',
        description: 'Draw a card to reveal insights about your potential.',
        mobiledescription: 'Draw a card to explore your potential.',
        sequence: 3,
        stagetype: 'draw',
        cardcount: 1,
        skipcount: 0,
        advancetext: 'Proceed to the next stage.',
        skiptext: 'Skip this stage.',
        interprettext: 'Interpret this card.',
        interpretationtype: 'default',
        isdeleted: false,
        StageCards: [
          {
            stagecardid: 3,
            stageid: 3,
            sequence: 1,
            tarotid: 80,
            uiid: 3,
            animationduration: 500,
            isdeleted: false,
            Animation: {
                animationid: 1,
                description: '',
                duration: 500,
                initial: {x:0,y:0,height:3,width:3},
              }
            }
        ],
        StagePlaceholders: [],
        StageCosts: []
      },
      {
        stageid: 4,
        layoutid: 1,
        name: 'Stage 4',
        description: 'Draw a card to gain clarity on your journey.',
        mobiledescription: 'Draw a card for clarity.',
        sequence: 4,
        stagetype: 'draw',
        cardcount: 1,
        skipcount: 0,
        advancetext: 'Proceed to the next stage.',
        skiptext: 'Skip this stage.',
        interprettext: 'Interpret this card.',
        interpretationtype: 'default',
        isdeleted: false,
        StageCards: [
          {
            stagecardid: 4,
            stageid: 4,
            sequence: 1,
            tarotid: 134,
            uiid: 4,
            animationduration: 500,
            isdeleted: false,
            Animation: {
                animationid: 1,
                description: '',
                duration: 500,
                initial: {x:0,y:0,height:3,width:3},
              }
            }
        ],
        StagePlaceholders: [],
        StageCosts: []
      },
      {
        stageid: 5,
        layoutid: 1,
        name: 'Stage 5',
        description: 'Draw a card to reveal insights about your long-term stability.',
        mobiledescription: 'Draw a card for insights on stability.',
        sequence: 5,
        stagetype: 'draw',
        cardcount: 1,
        skipcount: 0,
        advancetext: 'Finish the reading.',
        skiptext: 'Skip this stage.',
        interprettext: 'Interpret this card.',
        interpretationtype: 'default',
        isdeleted: false,
        StageCards: [
          {
            stagecardid: 5,
            stageid: 5,
            sequence: 1,
            tarotid: 124,
            uiid: 5,
            animationduration: 500,
            isdeleted: false,
            Animation: {
                animationid: 1,
                description: '',
                duration: 500,
                initial: {x:0,y:0,height:3,width:3},
              }
            }
        ],
        StagePlaceholders: [],
        StageCosts: []
      }
    ],
    tooltip: 'This layout helps you gain clarity and guidance.'
  };
  