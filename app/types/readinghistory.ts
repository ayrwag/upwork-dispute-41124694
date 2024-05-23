// types/readinghistory.ts
export interface ReadingHistory {
    readingid: string;
    userid: string;
    deckid: string;
    layoutid: string;
    timestamputc: string;
    usernotes: string | null;
    keywords: string | null;
    iscomplete: boolean;
    createdat: string;
    deckname: string;
    layoutname: string;
    cardcount: number;
}
