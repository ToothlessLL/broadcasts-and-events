import {writeFile, numberWithCommas} from './general.js';
import { GlobalFonts, createCanvas, loadImage, Canvas } from '@napi-rs/canvas';
import { broadcasts } from './broadcast data.js';
import { CommunityOpening, Colors, ClueTitles, TextOutput, getGPColor } from './config.ts';
import { get_skeleton_image } from './skeleton.ts';
import { Image } from '@napi-rs/canvas';

CommunityOpening.title = '2026 Winter Community Opening';
CommunityOpening.filename = '2026 Winter Community Opening.png';
CommunityOpening.width = 1005;
// CommunityOpening.height += 60;
const imageRootPath = './images/';

const extraGap = 0;

const canvas: Promise<Canvas> | Canvas = await get_skeleton_image(CommunityOpening);

// const filename = path.parse(import.meta.filename).name;
// console.log(`\x1b[48;5;201m\x1b[34;2;145;231;255m${filename}\x1b[0m`);

// loading custom fonts

interface DoubleBroadcasts {
	name: string;
	item1: string;
	item2: string;
}
const doubleBroadcasts: DoubleBroadcasts[] = [];

GlobalFonts.registerFromPath(`./Fonts/trajan-pro\\TrajanPro-Regular.ttf`, 'trajan pro');
GlobalFonts.registerFromPath(`.\\Fonts\\runescape_uf\\runescape_uf.ttf`, 'runescape');

/* paste here */
broadcasts.get(`Barrows dye`).data = {count: 124, value: 48711321.6};
broadcasts.get(`Shadow dye`).data = {count: 74, value: 593553858};
broadcasts.get(`Ice dye`).data = {count: 66, value: 503500000};
broadcasts.get(`Third Age dye`).data = {count: 22, value: 7725000000};
broadcasts.get(`Blood dye`).data = {count: 24, value: 7842499999.5};
broadcasts.get(`Third age full helmet`).data = {count: 3, value: 180570890};
broadcasts.get(`Third age platebody`).data = {count: 1, value: 215000000};
broadcasts.get(`Third age platelegs`).data = {count: 1, value: 407003380};
broadcasts.get(`Third age kiteshield`).data = {count: 1, value: 203692380.5};
broadcasts.get(`Backstab cape`).data = {count: 63, value: 951840.5};
broadcasts.get(`Third age mage hat`).data = {count: 3, value: 156918520.5};
broadcasts.get(`Third age robe top`).data = {count: 0, value: 295000000};
broadcasts.get(`Third age robe`).data = {count: 1, value: 211000001.5};
broadcasts.get(`Third age amulet`).data = {count: 1, value: 251024000};
broadcasts.get(`Sack of effigies`).data = {count: 28, value: 742950};
broadcasts.get(`Third age ranger coif`).data = {count: 0, value: 135315448.5};
broadcasts.get(`Third age ranger body`).data = {count: 1, value: 132000000};
broadcasts.get(`Third age ranger chaps`).data = {count: 2, value: 118077671.5};
broadcasts.get(`Third age vambraces`).data = {count: 0, value: 110929862};
broadcasts.get(`Explosive barrel`).data = {count: 1, value: 91733893};
broadcasts.get(`Third age druidic wreath`).data = {count: 5, value: 194503000};
broadcasts.get(`Third age druidic robe top`).data = {count: 0, value: 138550000};
broadcasts.get(`Third age druidic robe bottom`).data = {count: 4, value: 135055500};
broadcasts.get(`Third age druidic staff`).data = {count: 3, value: 193204053.5};
broadcasts.get(`Third age druidic cloak`).data = {count: 4, value: 119893500};
broadcasts.get(`Second-Age full helm`).data = {count: 0, value: 660500000.5};
broadcasts.get(`Second-Age platebody`).data = {count: 0, value: 987500000};
broadcasts.get(`Second-Age platelegs`).data = {count: 1, value: 2554450262.5};
broadcasts.get(`Second-Age sword`).data = {count: 0, value: 425055500};
broadcasts.get(`Orlando Smith's hat`).data = {count: 1, value: 15103500000};
broadcasts.get(`Second-Age mage mask`).data = {count: 0, value: 870500000};
broadcasts.get(`Second-Age robe top`).data = {count: 0, value: 1007620962.5};
broadcasts.get(`Second-Age robe bottom`).data = {count: 0, value: 907977928};
broadcasts.get(`Second-Age staff`).data = {count: 1, value: 320025093};
broadcasts.get(`Golden Compass`).data = {count: 4, value: 0};
broadcasts.get(`Second-Age range coif`).data = {count: 1, value: 535500000};
broadcasts.get(`Second-Age range top`).data = {count: 0, value: 890500000};
broadcasts.get(`Second-Age range legs`).data = {count: 0, value: 743554937};
broadcasts.get(`Second-Age bow`).data = {count: 3, value: 1374999996};
broadcasts.get(`Blank`).data = {count: 0, value: 0};
const topGP = [
	{name: 'Reamboo', gp: 75314612203}
	, {name: 'Elba', gp: 48636555442}
	, {name: 'trap donkey', gp: 44792056332}
	, {name: 'Finally', gp: 42960982222}
	, {name: 'AndyB', gp: 36190343531}
	, {name: 'Jenspa', gp: 33648630671}
	, {name: 'Drewen', gp: 30376538554}
	, {name: 'Zte', gp: 29149889919}
	, {name: 'Mr Cob', gp: 26847568548}
	, {name: 'o Mew', gp: 21661756963}
];
const totalCaskets = 163977 + 25;
const totalParticipants = 50;
// doubleBroadcasts.push({name: '', item1: '', item2: ''});
// doubleBroadcasts.push({name: '', item1: '', item2: ''});
ClueTitles.hard.base.list.push('GraceePants');
ClueTitles.master.base.list.push('Finally');
ClueTitles.master.base.list.push('Drewen');
ClueTitles.master.base.list.push('Ecruteak');
ClueTitles.elite.base.list.push('AndyB');
/*end here */

const textStart = 490;
const padding = 20;
const textCenter = (canvas.width - padding - textStart)/2 + textStart;
// const textCenter = 750;
let totalBroadcasts = 0;
let totalValue: bigint = BigInt(0);

// const imageRootPath = '.';
// const imageBase = loadImage(`${imageRootPath}/skeleton.png`);
const itemsPerRow = 5;
const itemImageMap: Promise<Image>[] = [];
const itemMap = new Map();

// const imageMetadata = new Map();

/*used to check if images are loading*/
// for (const [key, value] of broadcasts) {
//   	console.log(key);
// 	let litUnlit = 'lit';
// 	const test = await loadImage(`${imageRootPath}${value.filename}${key.toLowerCase() == 'blank' ? '' : `_${litUnlit}`}.png`);
// 	let index = itemImageMap.push(loadImage(`${imageRootPath}${value.filename}${key.toLowerCase() == 'blank' ? '' : `_${litUnlit}`}.png`)) - 1;
// 	itemMap.set(index, key);
// 	totalBroadcasts += value.data.count;
// 	totalValue += BigInt(value.data.count.toString()) * BigInt(value.data.value.toString());
// }


broadcasts.forEach(async (value, key) => {
	let litUnlit = value.data.count == 0 ? 'unlit' : 'lit';
	// let litUnlit = 'unlit';
	let index = itemImageMap.push(loadImage(`${imageRootPath}${value.filename}${key.toLowerCase() == 'blank' ? '' : `_${litUnlit}`}.png`)) - 1;
	itemMap.set(index, key);
	totalBroadcasts += value.data.count;
	totalValue += BigInt(value.data.count.toString()) * BigInt(Math.round(value.data.value).toString());
});

Promise.all([Promise.all(itemImageMap)])
.then(result => {
	const images = result[0];
	const context = canvas.getContext('2d');
	const textOutput: TextOutput[] = [];

	const textConfig: TextOutput = {
		font: ''
		, text: ''
		, fillStyle: ''
		, xPosition: 0
		, yPosition: 0
	};

	const tempTextConfig : TextOutput = {
		font: ''
		, text: ''
		, fillStyle: ''
		, xPosition: 0
		, yPosition: 0
	};
	
	textConfig.font =  `27px runescape`;
	textConfig.fillStyle = Colors.yellow;
	context.font = textConfig.font;
	context.fillStyle = textConfig.fillStyle;
	images.forEach((image, key) => {
		// let name = imageMetadata.get(key);
		let imageXPosition = 20 + ((key%itemsPerRow) * image.width);
		let imageYPosition = 63 + (image.height * Math.floor(key/itemsPerRow));
		context.drawImage(image, imageXPosition, imageYPosition, image.width, image.height);
		textConfig.text = broadcasts.get(itemMap.get(key)).data.count.toString();
		textConfig.xPosition = imageXPosition + 12;
		textConfig.yPosition = imageYPosition + 25;
		// !(broadcastList[key].count == 0 || broadcastList[key].count == 1) ? context.fillText(broadcastList[key].count.toString(), imageXPosition + 12, imageYPosition + 25) : null;
		!(broadcasts.get(itemMap.get(key)).data.count == 0 || broadcasts.get(itemMap.get(key)).data.count == 1) ? context.fillText(broadcasts.get(itemMap.get(key)).data.count.toString(), imageXPosition + 12, imageYPosition + 25) : null;
		!(broadcasts.get(itemMap.get(key)).data.count == 0 || broadcasts.get(itemMap.get(key)).data.count == 1) ? textOutput.push({...textConfig}) : null;
	});

	// context.font = '25px runescape';
	// context.fillStyle = Colors.yellow;
	// let title = '2024 Clue Chasers Winter Opening Log'.toUpperCase();
	// context.fillText(title, 100, 42);

	/*total caskets opened*/
	let xPosition;
	textConfig.font = '20px trajan pro';
	context.font = textConfig.font;
	textConfig.fillStyle = Colors.ivory;
	context.fillStyle = textConfig.fillStyle;
	let currentHeight = 106;
	textConfig.text = `Total caskets opened: `;
	textConfig.xPosition = textCenter - context.measureText(`Total caskets opened: ${numberWithCommas(totalCaskets)}`).width/2;
	textConfig.yPosition = currentHeight;
	textOutput.push({...textConfig});
	xPosition = textConfig.xPosition + context.measureText(textConfig.text).width;
	
	textConfig.font = '20px trajan pro';
	context.font = textConfig.font;
	textConfig.fillStyle = Colors.yellow;
	context.fillStyle = textConfig.fillStyle;
	textConfig.text = numberWithCommas(totalCaskets);
	textConfig.xPosition = xPosition;
	textConfig.yPosition = currentHeight;
	textOutput.push({...textConfig});

	/*total participants*/
	textConfig.fillStyle = Colors.ivory;
	textConfig.text = `Total participants: `;
	currentHeight += context.measureText(textConfig.text).actualBoundingBoxAscent + padding;
	// currentHeight += context.measureText(textConfig.text).actualBoundingBoxAscent + padding;
	textConfig.xPosition = textCenter - context.measureText(`Total participants: ${numberWithCommas(totalParticipants)}`).width/2;
	textConfig.yPosition = currentHeight;
	textOutput.push({...textConfig});
	xPosition = textConfig.xPosition + context.measureText(textConfig.text).width;
	
	textConfig.fillStyle = Colors.yellow;
	textConfig.text = numberWithCommas(totalParticipants);
	// currentHeight += context.measureText(textConfig.text).actualBoundingBoxAscent + padding;
	textConfig.xPosition = xPosition;
	textConfig.yPosition = currentHeight;
	textOutput.push({...textConfig});

	/*total broadcasts*/
	textConfig.fillStyle = Colors.ivory;
	textConfig.text = `Total broadcasts: `;
	currentHeight += context.measureText(textConfig.text).actualBoundingBoxAscent + padding;
	textConfig.xPosition = textCenter - context.measureText(`Total broadcasts: ${numberWithCommas(totalBroadcasts)}`).width/2;
	textConfig.yPosition = currentHeight;
	textOutput.push({...textConfig});
	xPosition = textConfig.xPosition + context.measureText(textConfig.text).width;

	textConfig.fillStyle = Colors.yellow;
	textConfig.text = numberWithCommas(totalBroadcasts);
	textConfig.xPosition = xPosition;
	textConfig.yPosition = currentHeight;
	textOutput.push({...textConfig});

	/*total value*/
	textConfig.fillStyle = Colors.ivory;
	textConfig.text = `Total value: ${numberWithCommas(totalValue)}`;
	currentHeight += context.measureText(textConfig.text).actualBoundingBoxAscent + padding;
	textConfig.xPosition = textCenter - context.measureText(textConfig.text).width/2;
	textConfig.yPosition = currentHeight;
	textConfig.text = `Total value: `;
	textOutput.push({...textConfig});
	tempTextConfig.text = textConfig.text;
	textConfig.fillStyle = getGPColor(totalValue);
	textConfig.text = totalValue.toLocaleString('en-US');
	textConfig.xPosition = textCenter - context.measureText(`${tempTextConfig.text}${textConfig.text}`).width/2 + context.measureText(tempTextConfig.text).width;
	textOutput.push({...textConfig});

	// // context.fillText(`Total value: `, textCenter - context.measureText(title).width/2, currentHeight);
	// // textConfig.fillStyle = getGPColor(totalValue);
	// // textConfig.text = totalValue.toLocaleString('en-US');
	// // textConfig.xPosition = textCenter - context.measureText(title).width/2 + context.measureText(`Total value: `).width;
	// // context.fillText(numberWithCommas(totalValue), textCenter - context.measureText(title).width/2 + context.measureText(`Total value: `).width, currentHeight);

	textConfig.text = `Top ${topGP.length} GP earned`;
	textConfig.fillStyle = Colors.ivory;
	currentHeight += context.measureText(textConfig.text).actualBoundingBoxAscent + padding + 10 + extraGap;
	textConfig.xPosition = textCenter - context.measureText(textConfig.text).width/2;
	textConfig.yPosition = currentHeight;
	textOutput.push({...textConfig});

	context.fillStyle = Colors.yellow;
	context.lineWidth = 3;
	context.strokeStyle = Colors.ivory;
	context.beginPath();
	context.moveTo(textCenter - context.measureText(textConfig.text).width/2, currentHeight + 4);
	context.lineTo(textCenter + context.measureText(textConfig.text).width/2, currentHeight + 4);
	context.stroke();

	topGP.forEach((value, key) => {
		let fullText = `${value.name}: ${numberWithCommas(value.gp)}`;
		// let name = `${value.name}: `;
		// let gp = numberWithCommas(value.gp);
		tempTextConfig.text = numberWithCommas(value.gp);
		textConfig.text = `${value.name}: `;
		textConfig.fillStyle = Colors.yellow;
		currentHeight += context.measureText(`${tempTextConfig.text}${textConfig.text}`).actualBoundingBoxAscent + 15;
		textConfig.yPosition = currentHeight;
		textConfig.xPosition = textCenter - context.measureText(`${tempTextConfig.text}${textConfig.text}`).width/2;
		textOutput.push({...textConfig});
		// context.fillText(name, textCenter - context.measureText(fullText).width/2, currentHeight);
		// context.fillStyle = '#4C77C4';
		tempTextConfig.text = `${value.name}: `;
		textConfig.text = numberWithCommas(value.gp);
		textConfig.fillStyle = getGPColor(BigInt(value.gp));
		textConfig.text = numberWithCommas(value.gp);
		textConfig.xPosition = textCenter - context.measureText(`${tempTextConfig.text}${textConfig.text}`).width/2 + context.measureText(tempTextConfig.text).width;
		// context.fillText(gp, textCenter - context.measureText(fullText).width/2 + context.measureText(name).width, currentHeight);
		textOutput.push({...textConfig});
	});

	if (doubleBroadcasts.length > 0) {
		textConfig.text = `Double Broadcasts`;
		// title = `Double Broadcasts`;
		textConfig.fillStyle = Colors.ivory;
		// context.fillStyle = Colors.ivory;
		currentHeight += context.measureText(textConfig.text).actualBoundingBoxAscent + padding + 10;
		textConfig.yPosition = currentHeight;
		textConfig.xPosition = textCenter - context.measureText(textConfig.text).width/2;
		textOutput.push({...textConfig});
		// context.fillText(title, textCenter - context.measureText(title).width/2, currentHeight);

		context.fillStyle = Colors.yellow;
		context.lineWidth = 3;
		context.strokeStyle = Colors.ivory;
		context.beginPath();
		context.moveTo(textCenter - context.measureText(textConfig.text).width/2, currentHeight + 4);
		context.lineTo(textCenter + context.measureText(textConfig.text).width/2, currentHeight + 4);
		context.stroke();

		doubleBroadcasts.forEach((value, key) => {
			let completeString = `${value.name}: ${value.item1} and ${value.item2}`;
			currentHeight += context.measureText(completeString).actualBoundingBoxAscent + padding;
			textConfig.yPosition = currentHeight;
			textConfig.fillStyle = Colors.yellow;
			textConfig.xPosition = textCenter - context.measureText(completeString).width/2;
			textConfig.text = `${value.name}: `;
			textOutput.push({...textConfig});

			tempTextConfig.text = textConfig.text;
			textConfig.text = value.item1;
			textConfig.fillStyle = broadcasts.get(value.item1).color;
			textConfig.xPosition = textCenter - context.measureText(completeString).width/2 + context.measureText(tempTextConfig.text).width;
			textOutput.push({...textConfig});

			textConfig.fillStyle = Colors.yellow;
			tempTextConfig.text = `${tempTextConfig.text}${textConfig.text}`;
			textConfig.text = ` and `;
			textConfig.xPosition = textCenter - context.measureText(completeString).width/2 + context.measureText(tempTextConfig.text).width;
			textOutput.push({...textConfig});

			tempTextConfig.text = `${tempTextConfig.text}${textConfig.text}`;
			textConfig.text = value.item2;
			textConfig.fillStyle = broadcasts.get(textConfig.text).color;
			textConfig.xPosition = textCenter - context.measureText(completeString).width/2 + context.measureText(tempTextConfig.text).width;
			textOutput.push({...textConfig});
		});
	}

	textConfig.text = `New Titles`;
	// title = `New Titles`;
	currentHeight += context.measureText(textConfig.text).actualBoundingBoxAscent + padding + 10 + extraGap;
	textConfig.yPosition = currentHeight;
	textConfig.fillStyle = Colors.ivory;
	textConfig.xPosition = textCenter - context.measureText(textConfig.text).width/2;
	textOutput.push({...textConfig});
	context.fillStyle = Colors.yellow;
	context.lineWidth = 3;
	context.strokeStyle = Colors.ivory;
	context.moveTo(textCenter - context.measureText(textConfig.text).width/2, currentHeight + 4);
	context.lineTo(textCenter + context.measureText(textConfig.text).width/2, currentHeight + 4);
	context.stroke();

	// context.font = '28px Cinzel';
	// title = `${clueTitles.easy.title}: ${names}`;

	/* line format */
	// textConfig.text = `${ClueTitles.easy.title}: `;
	// currentHeight += context.measureText(textConfig.text).actualBoundingBoxAscent + padding;
	// textConfig.fillStyle = ClueTitles.easy.base.color;
	// // textConfig.xPosition =  (canvas.width - 16 - textStart)/4 + textStart - context.measureText(textConfig.text).width/2;
	// textConfig.xPosition = textStart;
	// textConfig.yPosition = currentHeight;
	// textOutput.push({...textConfig});
	// context.fillStyle = ClueTitles.easy.base;
	// title = ClueTitles.easy.title;
	// context.fillText(title, (canvas.width - 16 - textStart)/4 + textStart - context.measureText(title).width/2, currentHeight);

	// context.strokeStyle = ClueTitles.easy.base.color;
	// context.beginPath();
	// context.moveTo(textStart, currentHeight + 4);
	// context.lineTo(textStart + context.measureText(textConfig.text).width, currentHeight + 4);
	// context.stroke();

	/* base title */
	for (const [key, value] of Object.entries(ClueTitles)) {
		if (value.base.list.length == 0) continue;
		textConfig.text = `${value.title}: `;
		currentHeight += context.measureText(textConfig.text).actualBoundingBoxAscent + padding;
		textConfig.fillStyle = value.base.color;
		// textConfig.xPosition =  (canvas.width - 16 - textStart)/4 + textStart - context.measureText(textConfig.text).width/2;
		textConfig.xPosition = textStart;
		textConfig.yPosition = currentHeight;
		textOutput.push({...textConfig});

		context.strokeStyle = value.base.color;
		context.lineWidth = 2;
		context.beginPath();
		context.moveTo(textStart, currentHeight + 4);
		context.lineTo(textStart + context.measureText(textConfig.text).width, currentHeight + 4);
		context.stroke();
		
		tempTextConfig.text = textConfig.text;
		tempTextConfig.xPosition = textConfig.xPosition;
		tempTextConfig.yPosition = textConfig.yPosition;

		value.base.list.forEach((rsn, key) => {
			textConfig.text = `${key == 0 ? '' : ','} ${rsn}`;
			textConfig.xPosition = textStart + context.measureText(tempTextConfig.text).width;
			textConfig.fillStyle = Colors.yellow;
			textOutput.push({...textConfig});
			tempTextConfig.text = `${tempTextConfig.text}${textConfig.text}`;
			tempTextConfig.xPosition = textConfig.xPosition;
		});
	}
	
	currentHeight += padding;

	/* golden title */
	for (const [key, value] of Object.entries(ClueTitles)) {
		// if (value.golden?.list.length == 0 || !value.golden) continue;
		// textConfig.text = `${value.title}: `;
		// currentHeight += context.measureText(textConfig.text).actualBoundingBoxAscent + padding;
		// textConfig.fillStyle = value.golden?.color;
		// // textConfig.xPosition =  (canvas.width - 16 - textStart)/4 + textStart - context.measureText(textConfig.text).width/2;
		// textConfig.xPosition = textStart;
		// textConfig.yPosition = currentHeight;
		// textOutput.push({...textConfig});

		// context.strokeStyle = value.golden?.color;
		// context.beginPath();
		// context.moveTo(textStart, currentHeight + 4);
		// context.lineTo(textStart + context.measureText(textConfig.text).width, currentHeight + 4);
		// context.stroke();
		
		// tempTextConfig.text = textConfig.text;
		// tempTextConfig.xPosition = textConfig.xPosition;
		// tempTextConfig.yPosition = textConfig.yPosition;

		value.golden?.list.forEach((rsn, key) => {
			/* center align */
			let fullText = `Congratulations to ${rsn.rsn}`// for getting ${value.title} at ${numberWithCommas(rsn.count)} clues!`;
			textConfig.text = `Congratulations to `;
			currentHeight += padding + context.measureText(fullText).actualBoundingBoxAscent;
			textConfig.yPosition = currentHeight;
			// textConfig.text = `${rsn} for getting `;
			textConfig.xPosition = textCenter - context.measureText(fullText).width/2;
			textConfig.fillStyle = Colors.ivory;
			textOutput.push({...textConfig});
			xPosition = textConfig.xPosition + context.measureText(textConfig.text).width;
			
			textConfig.text = rsn.rsn;
			textConfig.yPosition = currentHeight;
			// textConfig.text = `${rsn} for getting `;
			textConfig.xPosition = xPosition
			textConfig.fillStyle = Colors.yellow;
			textOutput.push({...textConfig});

			currentHeight += padding;
			textConfig.yPosition = currentHeight;

			fullText = `for getting ${value.title} at ${numberWithCommas(rsn.count)} clues!`;
			
			tempTextConfig.text = textConfig.text;
			tempTextConfig.xPosition = textConfig.xPosition;
			textConfig.text = `for getting `;
			textConfig.fillStyle = Colors.ivory;
			textConfig.xPosition = textCenter - context.measureText(fullText).width/2;
			textOutput.push({...textConfig});

			tempTextConfig.text = textConfig.text;
			tempTextConfig.xPosition = textConfig.xPosition;
			textConfig.text = value.title;
			textConfig.fillStyle = value.golden.color;
			textConfig.xPosition = textCenter - context.measureText(fullText).width/2 + context.measureText(tempTextConfig.text).width;
			textOutput.push({...textConfig});
			
			tempTextConfig.text = `${tempTextConfig.text}${textConfig.text}`;
			tempTextConfig.xPosition = textConfig.xPosition;
			textConfig.text = ` at `;
			textConfig.fillStyle = Colors.ivory;
			textConfig.xPosition = textCenter - context.measureText(fullText).width/2 + context.measureText(tempTextConfig.text).width;
			textOutput.push({...textConfig});
			
			tempTextConfig.text = `${tempTextConfig.text}${textConfig.text}`;
			tempTextConfig.xPosition = textConfig.xPosition;
			textConfig.text = numberWithCommas(rsn.count);
			textConfig.fillStyle = Colors.yellow;
			textConfig.xPosition = textCenter - context.measureText(fullText).width/2 + context.measureText(tempTextConfig.text).width;
			textOutput.push({...textConfig});
			
			tempTextConfig.text = `${tempTextConfig.text}${textConfig.text}`;
			tempTextConfig.xPosition = textConfig.xPosition;
			textConfig.text = ` clues!`;
			textConfig.fillStyle = Colors.ivory;
			textConfig.xPosition = textCenter - context.measureText(fullText).width/2 + context.measureText(tempTextConfig.text).width;
			textOutput.push({...textConfig});

			/* left align */
			// textConfig.text = `${rsn.rsn} for getting ${value.title} at ${numberWithCommas(rsn.count)} clues!`;
			// currentHeight += padding + context.measureText(textConfig.text).actualBoundingBoxAscent;
			// textConfig.yPosition = currentHeight;
			// // textConfig.text = `${rsn} for getting `;
			// textConfig.xPosition = textStart;// + context.measureText(tempTextConfig.text).width;
			// textConfig.fillStyle = Colors.yellow;
			// textOutput.push({...textConfig});
			// tempTextConfig.text = `${tempTextConfig.text}${textConfig.text}`;
			// tempTextConfig.xPosition = textConfig.xPosition;
		});
	}

	textOutput.forEach(text => {
		console.log(text);
		context.fillStyle = text.fillStyle;
		context.font = text.font;
		context.fillText(text.text, text.xPosition, text.yPosition);
	});

	/****** block format  */
	// currentHeight += context.measureText(title).actualBoundingBoxAscent + padding;

	// context.fillStyle = ClueTitles.easy.base;
	// title = ClueTitles.easy.title;
	// context.fillText(title, (canvas.width - 16 - textStart)/4 + textStart - context.measureText(title).width/2, currentHeight);
	// context.strokeStyle = ClueTitles.easy.base;
	// context.beginPath();
	// context.moveTo((canvas.width - 16 - textStart)/4 + textStart - context.measureText(title).width/2, currentHeight + 4);
	// context.lineTo((canvas.width - 16 - textStart)/4 + textStart + context.measureText(title).width/2, currentHeight + 4);
	// context.stroke();


	// context.fillStyle = ClueTitles.hards.base;
	// title = ClueTitles.hards.title;
	// context.fillText(title, (canvas.width - 16 - textStart)/4 * 3 + textStart - context.measureText(title).width/2, currentHeight);
	// context.strokeStyle = ClueTitles.hards.base;
	// context.beginPath();
	// context.moveTo((canvas.width - 16 - textStart)/4 * 3 + textStart - context.measureText(title).width/2, currentHeight + 4);
	// context.lineTo((canvas.width - 16 - textStart)/4 * 3 + textStart + context.measureText(title).width/2, currentHeight + 4);
	// context.stroke();

	// title = `im Crystal`;
	// currentHeight += context.measureText(title).actualBoundingBoxAscent + padding;
	// context.fillStyle = Colors.yellow;
	// context.fillText(title, (canvas.width - 16 - textStart)/4 + textStart - context.measureText(title).width/2, currentHeight);
	// title = `Pintura`;
	// context.fillText(title, (canvas.width - 16 - textStart)/4 * 3 + textStart - context.measureText(title).width/2, currentHeight);

	
	// title = `DryDinoP0re`;
	// currentHeight += context.measureText(title).actualBoundingBoxAscent + padding;
	// context.fillText(title, (canvas.width - 16 - textStart)/4 + textStart - context.measureText(title).width/2, currentHeight);
	// title = `Lady Aurora`;
	// context.fillText(title, (canvas.width - 16 - textStart)/4 * 3 + textStart - context.measureText(title).width/2, currentHeight);
	
	// title = `Bloodbarrer1`;
	// currentHeight += context.measureText(title).actualBoundingBoxAscent + padding;
	// context.fillText(title, (canvas.width - 16 - textStart)/4 + textStart - context.measureText(title).width/2, currentHeight);

	// currentHeight += context.measureText(title).actualBoundingBoxAscent + padding;

	// context.fillStyle = ClueTitles.elites.base;
	// title = ClueTitles.elites.title;
	// context.fillText(title, (canvas.width - 16 - textStart)/4 + textStart - context.measureText(title).width/2, currentHeight);
	// context.strokeStyle = ClueTitles.elites.base;
	// context.beginPath();
	// context.moveTo((canvas.width - 16 - textStart)/4 + textStart - context.measureText(title).width/2, currentHeight + 4);
	// context.lineTo((canvas.width - 16 - textStart)/4 + textStart + context.measureText(title).width/2, currentHeight + 4);
	// context.stroke();


	// context.fillStyle = ClueTitles.masters.base;
	// title = ClueTitles.masters.title;
	// context.fillText(title, (canvas.width - 16 - textStart)/4 * 3 + textStart - context.measureText(title).width/2, currentHeight);
	// context.strokeStyle = ClueTitles.masters.base;
	// context.beginPath();
	// context.moveTo((canvas.width - 16 - textStart)/4 * 3 + textStart - context.measureText(title).width/2, currentHeight + 4);
	// context.lineTo((canvas.width - 16 - textStart)/4 * 3 + textStart + context.measureText(title).width/2, currentHeight + 4);
	// context.stroke();

	// context.fillStyle = Colors.yellow;
	// title = `Yooper`;
	// currentHeight += context.measureText(title).actualBoundingBoxAscent + padding;
	// context.fillText(title, (canvas.width - 16 - textStart)/4 + textStart - context.measureText(title).width/2, currentHeight);
	// title = `Jenspa`;
	// context.fillText(title, (canvas.width - 16 - textStart)/4 * 3 + textStart - context.measureText(title).width/2, currentHeight);
	
	// title = `Annapoly`;
	// currentHeight += context.measureText(title).actualBoundingBoxAscent + padding;
	// context.fillText(title, (canvas.width - 16 - textStart)/4 + textStart - context.measureText(title).width/2, currentHeight);
	// title = `Strektre`;
	// context.fillText(title, (canvas.width - 16 - textStart)/4 * 3 + textStart - context.measureText(title).width/2, currentHeight);
	
	// currentHeight += context.measureText(title).actualBoundingBoxAscent + padding;
	// title = `Curtizio`;
	// context.fillText(title, (canvas.width - 16 - textStart)/4 * 3 + textStart - context.measureText(title).width/2, currentHeight);
	/********* end block format */

	return canvas.encode('png')
})
.then(result => {
	writeFile(CommunityOpening.filename, result)
})
.catch(error => console.log(error));
