import { AnimationData } from "./animationData";

export type Layout = {
    layoutid: number;
    name: string;
    introduction: string; // TODO: NEW FIELD
    description: string;
    thumbnail: string;
    isselectable: boolean; // TODO: NEW FIELD
    usercost: number;
    membercost: number;
    isdeleted: boolean;
    Placeholders: Placeholder[];
    Stages: Stage[];
  };

export type Placeholder = {
    placeholderid: number;
    layoutid: number;
    style: JSON;
    imagetype: 'imageurl' | 'cardid' | 'deckback';
    imageurl?: string;
    cardid?: number;
    tooltip?: string;
    labeltext?: string;
    labelstyle: JSON;
    width: number;
    height: number;
    Animation?: PlaceholderAnimation;
  };

export type StagePlaceholder = {
    stageplaceholderid: number;
    stageid: number;
    style: JSON;
    imagetype: 'imageurl' | 'cardid' | 'deckback';
    imageurl?: string;
    cardid?: number;
    tooltip?: string;
    labeltext?: string;
    labelstyle: JSON;
    width: number;
    height: number;
    Animation?: PlaceholderAnimation;
  };

export type StageCost = {
    stagecostid: number;
    stageid: number;
    costtype: 'Advance' | 'Skip' | 'Interpret';
    ismember: boolean;
    cost: number;
  };

export type Stage = {
    stageid: number;
    layoutid: number;
    name: string;
    description: string;
    sequence: number;
    stagetype: 'draw' | 'shuffle' | 'burn';
    cardcount: number;
    skipcount: number;
    advancetext: string;
    skiptext: string;
    interprettext: string;
    interpretationtype: string;
    isdeleted: boolean;
    StageCards: StageCard[];
    StageCosts: StageCost[];
    StagePlaceholders: StagePlaceholder[];
  };

export type StageCard = {
    stagecardid: number;
    stageid: number;
    sequence: number;
    stylestart: JSON;
    styleend: JSON;
    tarotid?: number;
    uiid?: number;
    animationduration: number;
    isdeleted: boolean;
    Tarot?: Tarot;
    Animation?: StageCardAnimation;
  };

export type Tarot = {
    tarotid: number;
    name: string;
    arcana: 'Major' | 'Minor';
  };

export type StageCardAnimation = {
  animationid: number;
  duration: number;
  initialx: number;
  initialy: number;
  initialz: number;
  initialr: number;
  initialheight: number;
  initialwidth: number;
  initialopacity: number;
  animationtimes: number[];
  animationxpositions: number[];
  animationypositions: number[];
  animationzpositions: number[] | null;
  animationrotations: number[] | null;
  animationheights: number[] | null;
  animationwidths: number[] | null;
  animationopacities: number[] | null;
  flipstates: boolean[];
  fliptimer: number[];
}

export type PlaceholderAnimation = {
  animationid: number;
  initialx: number;
  initialy: number;
  initialz: number;
  initialr: number;
  initialheight: number;
  initialwidth: number;
  initialopacity: number;
}
