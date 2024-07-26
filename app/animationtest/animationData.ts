import { parseAnimationParagraph } from '../../lib/utils';
import { CardAnimation } from '../components/readingcomponents/animationStep';

/*
Original test paragraph:
const DEFAULT_PARAGRAPH = `t:0, d:0, x:5, y:5, z:50, s:0.5, f:'back'; t:2000, d:240, x:95, y:5, f:'front'; t:1500, d:1000, x:50, y:5, f:'back'; t:750, d:3000, f: 'front'; d: 1000, f: 'back'
t:0, d:0, x:5, y:15, z:100, s:0.5, f:'back'; t:1700, d:480, x:81, y:15, f:'back';t:300, d:0, x:95, y:15, f:'front'; t:1500, d:1000, x:46, y:15, f:'back'
t:0, d:0, x:5, y:25, z:150, s:0.5, f:'back'; t:2000, d:720, x:95, y:25, f:'front'; t:1500, d:1000, x:42, y:25, f:'back'
t:0, d:0, x:5, y:35, z:200, s:0.5, f:'back'; t:2000, d:960, x:95, y:35, f:'front'; t:1500, d:1000, x:38, y:35, f:'back'
t:0, d:0, x:5, y:45, z:250, s:0.5, f:'back'; t:2000, d:1200, x:95, y:45, f:'front'; t:1500, d:1000, x:34, y:45, f:'back'
t:0, d:0, x:5, y:55, z:300, s:0.5, f:'back'; t:2000, d:1440, x:95, y:55, f:'front'; t:1500, d:1000, x:30, y:55, f:'back'
t:0, d:0, x:5, y:65, z:350, s:0.5, f:'back'; t:2000, d:1680, x:95, y:65, f:'front'; t:1500, d:1000, x:26, y:65, f:'back'
t:0, d:0, x:5, y:75, z:400, s:0.5, f:'back'; t:2000, d:1920, x:95, y:75, f:'front'; t:1500, d:1000, x:22, y:75, f:'back'
t:0, d:0, x:5, y:85, z:450, s:0.5, f:'back'; t:2000, d:2160, x:95, y:85, f:'front'; t:1500, d:1000, x:18, y:85, f:'back'
t:0, d:0, x:5, y:95, z:500, s:0.5, f:'back'; t:2000, d:2400, x:95, y:95, f:'front'; t:1500, d:1000, x:14, y:95, f:'back'
`;
*/

// This paragraph is for the Atmospheric Arcana spread
const DEFAULT_PARAGRAPH = `
t:0, d:0, x:-6, y: 50; t:500, x:7, y:16, z:50, h:8.96, v:26.66, f:'front'; d:8000, f: 'back', r:45
t:0, d:0, x:-6, y: 50; t:500, d:600, x:7, y:45, z:50, h:8.96, v:26.66, f:'front'; d:8050, f: 'back'
t:0, d:0, x:-6, y: 50; t:500, d:1200, x:7, y:75, z:50, h:8.96, v:26.66, f:'front'; d:8100, f: 'back'
t:0, d:0, x:-6, y: 50; t:500, d:1800, x:22, y:85, z:50, h:8.96, v:26.66, f:'front'; d:8150, f: 'back'
t:0, d:0, x:-6, y: 50; t:500, d:2400, x:35, y:25, z:50, h:16.5, v:48.9, f:'front'; d:8200, f: 'back'
t:0, d:0, x:-6, y: 50; t:500, d:3000, x:35, y:75, z:50, h:8.96, v:26.66, f:'front'; d:8250, f: 'back'
t:0, d:0, x:-6, y: 50; t:500, d:3600, x:50, y:85, z:50, h:8.96, v:26.66, f:'front'; d:8300, f: 'back'
t:0, d:0, x:-6, y: 50; t:500, d:4200, x:65, y:25, z:50, h:16.5, v:48.9, f:'front'; d:8350, f: 'back'
t:0, d:0, x:-6, y: 50; t:500, d:4800, x:65, y:75, z:50, h:8.96, v:26.66, f:'front'; d:8400, f: 'back'
t:0, d:0, x:-6, y: 50; t:500, d:5400, x:78, y:85, z:50, h:8.96, v:26.66, f:'front'; d:8450, f: 'back'
t:0, d:0, x:-6, y: 50; t:500, d:6000, x:94, y:16, z:50, h:8.96, v:26.66, f:'front'; d:8500, f: 'back'
t:0, d:0, x:-6, y: 50; t:500, d:6600, x:94, y:45, z:50, h:8.96, v:26.66, f:'front'; d:8550, f: 'back'
t:0, d:0, x:-6, y: 50; t:500, d:7200, x:94, y:75, z:50, h:8.96, v:26.66, f:'front'; d:8600, f: 'back'
`;

const SECOND_PARAGRAPH = `x:9, y:17, z:50, h:8.96, v:26.66; t:50, r:45, f: 'front'
x:9, y:46, z:50, h:8.96, v:26.66; d:50, t:50, r:45, f: 'front'
x:9, y:76, z:50, h:8.96, v:26.66; d:100, t:50, r:45, f: 'front'
x:24, y:86, z:50, h:8.96, v:26.66; d:150, t:50, r:45, f: 'front'
x:37, y:26, z:50, h:16.5, v:48.9; d:200, t:50, r:45, f: 'front'
x:37, y:76, z:50, h:8.96, v:26.66; d:250, t:50, r:45, f: 'front'
x:52, y:86, z:50, h:8.96, v:26.66; d:250, t:50, r:45, f: 'front'
x:67, y:26, z:50, h:16.5, v:48.9; d:200, t:50, r:45, f: 'front'
x:67, y:76, z:50, h:8.96, v:26.66; d:300, t:50, r:45, f: 'front'
x:80, y:86, z:50, h:8.96, v:26.66; d:350, t:50, r:45, f: 'front'
x:96, y:17, z:50, h:8.96, v:26.66; d:400, t:50, r:45, f: 'front'
x:96, y:46, z:50, h:8.96, v:26.66; d:400, t:50, r:45, f: 'front'
x:96, y:76, z:50, h:8.96, v:26.66; d:400, t:50, r:45, f: 'front'`;

const paragraphs = DEFAULT_PARAGRAPH.split('\n').filter(Boolean);
const secondParagraphs = SECOND_PARAGRAPH.split('\n').filter(Boolean);

const cardAnimations: CardAnimation[] = paragraphs.map(paragraph => parseAnimationParagraph(paragraph));
const cardAnimations2: CardAnimation[] = secondParagraphs.map(paragraph => parseAnimationParagraph(paragraph));

export { cardAnimations, cardAnimations2 };
