// lib/utils.ts
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { Layout, Reading } from '@/app/types';
import { GraphicsData } from '@/app/types/animationData';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const createAuthHeaders = (token: string) => {
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// Helper function to create an array filled with a value
const createFilledArray = (value: number, length: number): number[] => Array(length).fill(value);
const checkArrayLength = (array: number[] | null, length: number): number[] => {
  if (!array) {
    return createFilledArray(0, length);
  }
  if (array.length < length) {
    const diff = length - array.length;
    return [...array, ...Array(diff).fill(array[array.length - 1])];
  }
  return array;
}

function getImageUrl(imagetype: string, imageurl: string | undefined, folder: string, deckBackImage: string): string {
  if (imagetype === 'anchor') {
      return '';
  }
  if (imagetype === 'deckback') {
      return `/decks/${folder}/${deckBackImage}`;
  }
  if (imagetype === 'imageurl') {
      if (imageurl && imageurl.startsWith('/')) {
          return imageurl;
      }
      if (imageurl) {
          return `/decks/${folder}/${imageurl}`;
      }
  }
  return `/dot.png`;
}

export const createRenderablePlaceholders = (layout: Layout, reading: Reading): GraphicsData[] => {
  const placeholdersData = layout.Placeholders.map(placeholder => {
    // console.log('Processing placeholder:', placeholder);
    return {
      id: placeholder.placeholderid,
      frontImage: getImageUrl(placeholder.imagetype, placeholder.imageurl, reading.folder, reading.deckBackImage),
      backImage: getImageUrl(placeholder.imagetype, placeholder.imageurl, reading.folder, reading.deckBackImage),
      title: placeholder.labeltext,
      uiid: -1,
      type: placeholder.imagetype === 'anchor' ? 'anchor' : 'placeholder',
      duration: 0,
      initial: {
        x: placeholder.Animation.initial?.x ?? 0,
        y: placeholder.Animation.initial?.y ?? 0,
        z: placeholder.Animation.initial?.z ?? 0,
        r: placeholder.Animation.initial?.r ?? 0,
        height: placeholder.Animation.initial?.height ?? 100,
        width: placeholder.Animation.initial?.width ?? 100,
        opacity: placeholder.Animation.initial?.opacity ?? 1
      },
      animation: {
        times: [1],
        x: [placeholder.Animation.initial?.x ?? 0],
        y: [placeholder.Animation.initial?.y ?? 0],
        z: [placeholder.Animation.initial?.z ?? 25],
        r: [placeholder.Animation.initial?.r ?? 0],
        height: [placeholder.Animation.initial?.height ?? 100],
        width: [placeholder.Animation.initial?.width ?? 100],
        opacity: [placeholder.Animation.initial?.opacity ?? 1]
      },
      flipstates: [],
      fliptimer: [],
      animationid: 0,
      description: ''
    } as GraphicsData;
  });

  return placeholdersData;
}

export const createRenderableStagePlaceholders = (layout: Layout, reading: Reading): GraphicsData[] => {
  const stagePlaceholdersData = layout.Stages.reduce<GraphicsData[]>((acc, stage) => {
    const stagePlaceholderGraphics = stage.StagePlaceholders.map(stagePlaceholder => {
      return {
        id: stagePlaceholder.stageplaceholderid,
        frontImage: getImageUrl(stagePlaceholder.imagetype, stagePlaceholder.imageurl, reading.folder, reading.deckBackImage),
        backImage: getImageUrl(stagePlaceholder.imagetype, stagePlaceholder.imageurl, reading.folder, reading.deckBackImage),
        title: stagePlaceholder.labeltext,
        uiid: -1,
        type: stagePlaceholder.imagetype === 'anchor' ? 'anchor' : 'placeholder',
        duration: 0,
        initial: {
          x: stagePlaceholder.Animation.initial?.x ?? 0,
          y: stagePlaceholder.Animation.initial?.y ?? 0,
          z: stagePlaceholder.Animation.initial?.z ?? 0,
          r: stagePlaceholder.Animation.initial?.r ?? 0,
          height: stagePlaceholder.Animation.initial?.height ?? 100,
          width: stagePlaceholder.Animation.initial?.width ?? 100,
          opacity: stagePlaceholder.Animation.initial?.opacity ?? 1
        },
        animation: {
          times: [1],
          x: [stagePlaceholder.Animation.initial?.x ?? 0],
          y: [stagePlaceholder.Animation.initial?.y ?? 0],
          z: [stagePlaceholder.Animation.initial?.z ?? 25],
          r: [stagePlaceholder.Animation.initial?.r ?? 0],
          height: [stagePlaceholder.Animation.initial?.height ?? 100],
          width: [stagePlaceholder.Animation.initial?.width ?? 100],
          opacity: [stagePlaceholder.Animation.initial?.opacity ?? 1]
        },
        flipstates: [],
        fliptimer: [],
        animationid: 0,
        description: ''
      } as GraphicsData;
    });
    return [...acc, ...stagePlaceholderGraphics];
  }, []);

  return stagePlaceholdersData;
}

export const createRenderableCards = (layout: Layout, reading: Reading): GraphicsData[] => {
  const latestStageIndex = reading.readingstages.length - 1;

  const initialGraphicsData: GraphicsData[] = reading.readingstages
    .sort((a, b) => a.position - b.position)
    .reduce<GraphicsData[]>((acc, currentStage) => {
      const convertedGraphicsData = currentStage.cardDetails.map(cardDetail => {
        return {
          id: cardDetail.cardId,
          frontImage: `/decks/${reading.folder}/${cardDetail.cardImageLink}`,
          backImage: `/decks/${reading.folder}/${reading.deckBackImage}`,
          title: cardDetail.cardName,
          uiid: -1,
          type: 'card',
          duration: 0,
          initial: { x: 0, y: 0, z:0, r: 0, height: 0, width: 0, opacity: 0 },
          animation: { times: [], x: [], y: [], z: [], r: [], opacity: [], height: [], width: [] },
          flipstates: [],
          fliptimer: [],
          animationid: 0,
          description: ''
        } as GraphicsData;
      });
      return [...acc, ...convertedGraphicsData];
    }, []
  );

  const updatedGraphicsData = initialGraphicsData.map((graphicsData: GraphicsData, index) => {
    layout.Stages.forEach((stage, stageIndex) => {
      // console.log('Processing stage:', stageIndex);
      if (stageIndex <= latestStageIndex) {
        // console.log('This is a current stage. Comparing stage.StageCards.uiid with index:', stage.StageCards, index);
        const stageCard = stage.StageCards.find(card => card.uiid === index);
        if (stageCard && stageCard.Animation) {
          graphicsData.initial = {
            x: stageCard.Animation.initial.x ?? 0,
            y: stageCard.Animation.initial.y ?? 0,
            z: stageCard.Animation.initial.z ?? 0,
            r: stageCard.Animation.initial.r ?? 0,
            height: stageCard.Animation.initial.height ?? 0,
            width: stageCard.Animation.initial.width ?? 0,
            opacity: stageCard.Animation.initial.opacity ?? 1
          };
          graphicsData.duration = stageCard.Animation.duration ?? 0;

          graphicsData.animation = {
            times: stageCard?.Animation?.animation?.times ?? [1],
            x: stageCard?.Animation?.animation?.x ?? [],
            y: stageCard?.Animation?.animation?.y ?? [],
            z: stageCard?.Animation?.animation?.z ?? [stageCard?.Animation?.initial?.z ?? 45],
            r: stageCard?.Animation?.animation?.r ?? [],
            height: stageCard?.Animation?.animation?.height ?? [],
            width: stageCard?.Animation?.animation?.width ?? [],
            opacity: stageCard?.Animation?.animation?.opacity ?? []
          };
          graphicsData.flipstates = stageCard.Animation.flipstates;
          graphicsData.fliptimer = stageCard.Animation.fliptimer;
          graphicsData.duration = stageCard.Animation.duration;
    
          // Get the length of the time array
          const animationLength = graphicsData.animation.times.length;
  
          graphicsData.animation.x = checkArrayLength(graphicsData.animation.x, animationLength);
          graphicsData.animation.y = checkArrayLength(graphicsData.animation.y, animationLength);
          graphicsData.animation.z = checkArrayLength(graphicsData.animation.z, animationLength);
          graphicsData.animation.r = checkArrayLength(graphicsData.animation.r, animationLength);
          graphicsData.animation.height = checkArrayLength(graphicsData.animation.height, animationLength);
          graphicsData.animation.width = checkArrayLength(graphicsData.animation.width, animationLength);
          graphicsData.animation.opacity = checkArrayLength(graphicsData.animation.opacity, animationLength);
          graphicsData.flipstates = stageCard.Animation.flipstates ?? [];
          graphicsData.fliptimer = stageCard.Animation.fliptimer ?? [];
        }
      }
    });
    return graphicsData;
  });
  return updatedGraphicsData;
}
