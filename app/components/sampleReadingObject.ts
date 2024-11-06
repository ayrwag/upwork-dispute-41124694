// app/components/sampleReadingObject.ts
import { Reading } from '@/app/types';

const getSampleReading = (): Reading => {
  return {
    readingid: '-1',
    layoutid: -1,
    timestamputc: new Date().toISOString(),
    userid: 1,
    deckid: 2,
    status: 'complete',
    readingtype: 'sample',
    isdeleted: false,
    createdAt: '2024-11-01',
    updatedAt: '2024-11-01',
    folder: 'riderwaite',
    deckBackImage: 'cardback.png',
    cardwidth: 300,
    cardheight: 500,
    iscomplete: true,
    shuffledcardids: [],
    readingstages: [
      {
        readingid: -1,
        stageid: -1,
        cardids: [79],
        isdeleted: false,
        isskipped: false,
        interpretation: {
            interpretationid: '-1',
            isdeleted: false,
            readingstageid: -1,
            requesttollm: '',
            status: 'pending',
            timestamputc: '2024-11-01',
            interpretation: '',
            keywords: ''
        },
        readingstageid: '-1',
        position: 1,
        cardDetails: [
          {
            cardId: 79,
            cardName: 'The Fool',
            cardImageLink: 'fool.jpg',
          },
        ],
        createdAt: '2024-11-01',
        updatedAt: '2024-11-01'
      },
      {
        readingid: -1,
        stageid: -2,
        cardids: [101],
        isdeleted: false,
        isskipped: false,
        interpretation: {
            interpretationid: '-2',
            isdeleted: false,
            readingstageid: -2,
            requesttollm: '',
            status: 'pending',
            timestamputc: '2024-11-01',
            interpretation: '',
            keywords: ''
        },
        readingstageid: '-2',
        position: 2,
        cardDetails: [
          {
            cardId: 101,
            cardName: 'Ace of Cups',
            cardImageLink: 'cups01.jpg',
          },
        ],
        createdAt: '2024-11-01',
        updatedAt: '2024-11-01'
      },
      {
        readingid: -1,
        stageid: -3,
        cardids: [80],
        isdeleted: false,
        isskipped: false,
        interpretation: {
            interpretationid: '-3',
            isdeleted: false,
            readingstageid: -3,
            requesttollm: '',
            status: 'pending',
            timestamputc: '2024-11-01',
            interpretation: '',
            keywords: ''
        },
        readingstageid: '-3',
        position: 3,
        cardDetails: [
          {
            cardId: 80,
            cardName: 'The Magician',
            cardImageLink: 'magician.jpg',
          },
        ],
        createdAt: '2024-11-01',
        updatedAt: '2024-11-01'
      },
      {
        readingid: -1,
        stageid: -4,
        cardids: [134],
        isdeleted: false,
        isskipped: false,
        interpretation: {
            interpretationid: '-4',
            isdeleted: false,
            readingstageid: -4,
            requesttollm: '',
            status: 'pending',
            timestamputc: '2024-11-01',
            interpretation: '',
            keywords: ''
        },
        readingstageid: '-4',
        position: 4,
        cardDetails: [
          {
            cardId: 134,
            cardName: 'Six of Swords',
            cardImageLink: 'swords06.jpg',
          },
        ],
        createdAt: '2024-11-01',
        updatedAt: '2024-11-01'
      },
      {
        readingid: -1,
        stageid: -5,
        cardids: [124],
        isdeleted: false,
        isskipped: false,
        readingstageid: '-5',
        position: 5,
        cardDetails: [
          {
            cardId: 124,
            cardName: 'Ten of Pentacles',
            cardImageLink: 'pents10.jpg',
          },
        ],
        interpretation: {
          interpretationid: '-1',
          isdeleted: false,
          readingstageid: -5,
          requesttollm: '',
          status: 'complete',
          timestamputc: '2024-11-01',
          interpretation: 'Focus on building a lasting legacy and appreciating the stability, family, and abundance that surrounds you today.',
          keywords: 'Wealth, legacy, family'
        },
        createdAt: '2024-11-01',
        updatedAt: '2024-11-01'
      },
    ],
  };
};

export default getSampleReading;
