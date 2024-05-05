// ReadingCanvas.tsx
import React, { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { ReadingCanvasProps } from '../../types/ReadingCanvasProps';
import { AnimateGroup } from "react-simple-animate";
import ReadingInterpretationComponent from './ReadingInterpretationComponent';
import ReadingActionsComponent from './ReadingActionsComponent';
import ReadingTableComponent from './ReadingTableComponent';
import CardComponent from './CardComponent';
import { CardDetail } from '../../types/reading';
import PlaceholdersRendererComponent from './PlaceholdersRendererComponent';
import CardDetailExtension from '../../types/cardDetailExtension';
import AnimatedCardsComponent from './AnimatedCardsComponent';
import StaticCardsComponent from './StaticCardsComponent';

const ReadingCanvas: React.FC<ReadingCanvasProps> = ({ 
  reading, 
  layout,
  isAnimating,
  isPolling,
  onRequestInterpretation,
  onNavigate,
  onCloseReading
}) => {
  const router = useRouter();
  
  const uiCardDetails = useMemo(() => {
    console.log('useMemo Reading:', reading); // , layout);
    if (!reading || !reading.readingstages || !layout || !layout.Stages) return [];

    const latestStageIndex = reading.readingstages.length - 1;
    type uiCardDetail = CardDetail & CardDetailExtension;

    const initialUiCardDetails = reading.readingstages
      .sort((a, b) => a.position - b.position)
      .reduce<uiCardDetail[]>((acc, currentStage) => {
      const extendedCardDetails = currentStage.cardDetails.map(cardDetail => ({
        ...cardDetail,
        key: `${Math.abs(cardDetail.cardId)}-${currentStage.position}`,
        source: `/decks/${reading.folder}/${cardDetail.cardImageLink}`,
        isAnimated: false,
        stylestart: {},
        styleend: {},
        animationDuration: 0,
        sequence: 0
      }));
      return [...acc, ...extendedCardDetails];
    }, []);

    const updatedUiCardDetails = initialUiCardDetails.map((cardDetail, index) => {
      layout.Stages.forEach((stage, stageIndex) => {
        if (stageIndex <= latestStageIndex) {
          stage.StageCards.forEach(stageCard => {
            if (index === stageCard.uiid) {
              cardDetail.styleend = stageCard.styleend as React.CSSProperties;
              if (stageIndex === latestStageIndex) {
                cardDetail.stylestart = stageCard.stylestart as React.CSSProperties;
                cardDetail.animationDuration = stageCard.animationduration;
                cardDetail.isAnimated = true;
                cardDetail.sequence = stageCard.sequence;
              }
            }
          });
        }
      });
      return cardDetail;
    });
    return updatedUiCardDetails;
  }, [reading, layout]);

  const nonAnimatedElements: JSX.Element[] = uiCardDetails.filter(item => !item.isAnimated).map((item, index) => (
    <div style={item.styleend as React.CSSProperties} key={`div${Math.abs(item.cardId)}-${index}`}>
      <CardComponent mykey={item.key} source={item.source} alt={item.cardName} title={item.cardName} height={reading.cardheight} width={reading.cardwidth} />
    </div>
  ));


  function getInterpretationOutput(): string {
    const currentInterpretation = reading.readingstages[reading.readingstages.length - 1].interpretation;
    console.log('Current interpretation:', currentInterpretation);
    if (!currentInterpretation) return '';
    if (currentInterpretation.interpretationid)
    {
      if (currentInterpretation.status === 'Complete') {
        return currentInterpretation.interpretation || '';
      } else {
        return 'skeleton';
      }
    } else {
      return '';
    }
  }

  return (
    <ReadingTableComponent>
      <ReadingInterpretationComponent 
        output = {getInterpretationOutput()} 
      />
      <PlaceholdersRendererComponent reading={reading} layout={layout} />
      {reading && reading.readingstages && (
        <AnimateGroup play={true}>
          <StaticCardsComponent
            cards={uiCardDetails.filter(item => !item.isAnimated)}
            cardHeight={reading.cardheight}
            cardWidth={reading.cardwidth}
          />
          <AnimatedCardsComponent
            cards={uiCardDetails.filter(item => item.isAnimated)}
            cardHeight={reading.cardheight}
            cardWidth={reading.cardwidth}
          />
        </AnimateGroup>
      )}
      <ReadingActionsComponent
        layout={layout}
        reading={reading}
        isAnimating={false} // TODO
        onNavigate={onNavigate}
        onRequestInterpretation={onRequestInterpretation}
        onCloseReading={onCloseReading}
      />
    </ReadingTableComponent>
  );
};

export default ReadingCanvas;
