import { parseAnimationParagraph } from '../../lib/utils';
import { CardAnimation } from '../components/readingcomponents/animationStep';

/*
const DEFAULT_PARAGRAPH = `x:5, y:5, z: 100, r: 0, s:1, b:1, o:1, f:'back'; x:95, y:95, z: 50, r: 0, s:1, b:2, o:1, f:'front'; x:40, y:5, f:'back';x:55, y:55, z: 50, r: 0, s:1, b:2, o:1, f:'front'; x:5, y:5, z: 100, r: 0, s:1, b:1, o:1, f:'back'; x:41, y:95, f:'front'`;
*/
/*
const DEFAULT_PARAGRAPH = `t:2000, d:500, x:5, y:5, z:100, r:0, s:1, b:1, o:1, f:'back'; x:95, y:95, z:50, r:0, s:1, b:2, o:1, f:'front'; x:40, y:5, f:'back'
t:1500, d:1000, x:15, y:15, z:50, r:0, s:0.875, b:2, o:1, f:'front'; x:85, y:85, z:100, r:0, s:0.875, b:1, o:1, f:'back'; x:46, y:15, f:'front'
t:1400, d:800, x:25, y:25, z:100, r:0, s:0.75, b:1, o:1, f:'back'; x:75, y:75, z:50, r:0, s:0.75, b:2, o:1, f:'front'; x:40, y:25, f:'back'
t:1100, d:600, x:35, y:35, z:50, r:0, s:0.625, b:2, o:1, f:'front'; x:65, y:65, z:100, r:0, s:0.625, b:1, o:1, f:'back'; x:41, y:35, f:'front'
t:1000, d:500, x:45, y:45, z:100, r:0, s:0.5, b:1, o:1, f:'back'; x:55, y:55, z:50, r:0, s:0.5, b:2, o:1, f:'front'; x:49, y:45, f:'back'
t:500, d:0, x:55, y:55, z:50, r:0, s:0.5, b:2, o:1, f:'front'; x:45, y:45, z:100, r:0, s:0.5, b:1, o:1, f:'back'; x:49, y:55, f:'front'
t:500, d:0, x:65, y:65, z:100, r:0, s:0.625, b:1, o:1, f:'back'; x:35, y:35, z:50, r:0, s:0.625, b:2, o:1, f:'front'; x:45, y:65, f:'back'
t:500, d:0, x:75, y:75, z:50, r:0, s:0.75, b:2, o:1, f:'front'; x:25, y:25, z:100, r:0, s:0.75, b:1, o:1, f:'back'; x:43, y:75, f:'front'
t:500, d:0, x:85, y:85, z:100, r:0, s:0.875, b:1, o:1, f:'back'; x:15, y:15, z:50, r:0, s:0.875, b:2, o:1, f:'front'; x:43, y:85, f:'back'
t:500, d:0, x:95, y:95, z:50, r:0, s:1, b:2, o:1, f:'front'; x:5, y:5, z:100, r:0, s:1, b:1, o:1, f:'back'; x:41, y:95, f:'front'`;
*/

/*
const DEFAULT_PARAGRAPH = `t:0, d:0, x:5, y:5, z:50, s:0.5, f:'back'; t:2000, d:240, x:95, y:5, f:'front'; t:1500, d:1000, x:50, y:5, f:'back'; d:3000, f: 'front'; d: 1000, f: 'back'
const DEFAULT_PARAGRAPH = `t:0, d:0, x:5, y:5, z:50, s:0.5, f:'back'; t:2000, d:240, x:95, y:5, f:'front'; t:1500, d:1000, x:50, y:5, f:'back'
*/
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


const paragraphs = DEFAULT_PARAGRAPH.split('\n').filter(Boolean);

const cardAnimations: CardAnimation[] = paragraphs.map(paragraph => parseAnimationParagraph(paragraph));

console.log('Parsed card animations:', cardAnimations);

export { cardAnimations };
