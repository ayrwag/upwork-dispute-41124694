export type Reading = {
  readingid: string;
  userid: number;
  deckid: number;
  layoutid: number;
  timestamputc: string;
  status: string;
  readingtype: string;
  folder: string;
  deckBackImage: string;
  cardwidth: number;
  cardheight: number;
  usernotes?: string;
  shuffledcardids: number[];
  iscomplete: boolean;
  isdeleted: boolean;
  readingstages: ReadingStage[];
  createdAt: string;
  updatedAt: string;
};

export type CardDetail = {
  cardId: number;
  cardName: string;
  cardImageLink: string;
}

export type ReadingStage = {
  readingstageid: string;
  readingid: number;
  stageid: number;
  position: number;
  cardids: number[];
  isdeleted: boolean;
  isskipped: boolean;
  interpretation: Interpretation;
  cardDetails: CardDetail[];
  createdAt: string;
  updatedAt: string;
};

export type Interpretation = {
  interpretationid: string;
  readingstageid: number;
  requesttollm: string;
  interpretation?: string;
  keywords?: string;
  timestamputc: string;
  status: string;
  isdeleted: boolean;
};

