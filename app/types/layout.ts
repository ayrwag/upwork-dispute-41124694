import { AnimationData } from "./animationData";

export type Layout = {
    layoutid: number;
    name: string;
    introduction: string;
    mobileintroduction: string;
    description: string;
    thumbnail: string;
    isselectable: boolean;
    usercost: number;
    membercost: number;
    isdeleted: boolean;
    Placeholders: Placeholder[];
    Stages: Stage[];
    tooltip: string;
  };

export type Placeholder = {
    placeholderid: number;
    layoutid: number;
    style: JSON;
    imagetype: 'imageurl' | 'cardid' | 'deckback' | 'anchor';
    imageurl?: string;
    cardid?: number;
    tooltip?: string;
    labeltext?: string;
    labelstyle: JSON;
    width: number;
    height: number;
    Animation: AnimationData;
  };

export type StagePlaceholder = {
    stageplaceholderid: number;
    stageid: number;
    style: JSON;
    imagetype: 'imageurl' | 'cardid' | 'deckback' | 'anchor';
    imageurl?: string;
    cardid?: number;
    tooltip?: string;
    labeltext?: string;
    labelstyle: JSON;
    width: number;
    height: number;
    Animation: AnimationData;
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
    mobiledescription: string;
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
    stylestart?: JSON;
    styleend?: JSON;
    tarotid?: number;
    uiid?: number;
    animationduration: number;
    isdeleted: boolean;
    Tarot?: Tarot;
    Animation?: AnimationData;
  };

export type Tarot = {
    tarotid: number;
    name: string;
    arcana: 'Major' | 'Minor';
  };
