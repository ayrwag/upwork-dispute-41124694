// types/deck.ts
export interface Deck {
    deckid: number;
    name: string;
    imageurl: string;
}
  
// This isn't used anywhere yet.
export interface Card { 
    cardid: number; 
    deckid: number; 
    tarotid: number; 
    arcana: string; 
    title: string; 
    imageurl: string; 
    numericalrating: number; 
    meaning1: string; 
    meaning2: string;
    meaning3: string;
    meaning4: string;
    meaning5: string;
    thumbnailurl: string; 
    isdeleted: boolean; 
}
