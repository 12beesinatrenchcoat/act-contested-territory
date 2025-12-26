import { base } from "$app/paths";
import { createCanvas, loadImage } from "canvas";
import formatScore from "$lib/formatScore"
import opentype, { type Font } from "opentype.js";

export const prerender = true;

let exo: Font, titilliumWebRegular: Font, titilliumWebBold: Font;

const colors = {
	conflict1: "#ae90fb",
	conflict2: "#9168cd",
	conflict3: "#421173",

	light1: "#17b6f8",
	light2: "#209bdd",
	light3: "#122c6f",

	FTR: "#8840bf",
	ETR: "#937dd4",
	BYD: "#d92f00",
}

const SCALE = 2.0;

const canvas = createCanvas(1080 * SCALE, 1080 * SCALE);
const ctx = canvas.getContext("2d");
ctx.scale(SCALE, SCALE);

export async function GET({ fetch, setHeaders }) {
	/* EVENT HAS ENDED! */
	return Response.redirect("https://assets.glasseater.moe/ctmap/finalmap.jpg", 301);

	/* Previously live code follows. */

	console.log("Image request recieved!");
	console.time()

	const { map, totals } = await (await fetch(base + "/api/data")).json() as Data;
	console.timeLog("default", "Data fetched…");

	// Reset the canvas
	ctx.clearRect(0, 0, canvas.width, canvas.height);

	// Background
	ctx.fillStyle = "lightgrey";
	ctx.fillRect(0, 0, canvas.width, canvas.height);

	// Importing fonts…
	// It feels like there's a better way to do this… but it works.
	// And I hate it, but it'll do for now (forever).
	await Promise.all([
		fetch(base + "/fonts/Exo-Regular.subset.ttf"),
		fetch(base + "/fonts/TitilliumWeb-Regular.subset.ttf"),
		fetch(base + "/fonts/TitilliumWeb-Bold.subset.ttf"),
	]).then(async res => {
		await Promise.all([
			res[0].arrayBuffer(),
			res[1].arrayBuffer(),
			res[2].arrayBuffer(),
		]).then(arr => { // wtf am i doing
			exo = opentype.parse(arr[0]);
			titilliumWebRegular = opentype.parse(arr[1]);
			titilliumWebBold = opentype.parse(arr[2]);
		});
	});

	console.timeLog("default", "Fonts imported…");

	// Fetch and draw all the images first
	const images = [];
	for (let i = 0; i < map.length; i++) {
		const x = (i % 9) * 110 + 50;
		const y = Math.floor(i / 9) * 110 + 50;

		// Tile background
		if (map[i][1] !== null) {
			const url = "https://assets.glasseater.moe/ctmap/" + map[i][1]?.replace(".webp", ".jpg");
			const image = loadImage(url)
				.then((image) => {
					ctx.drawImage(image, x, y, 100, 100);
				})
				.catch((error) => {
					console.error("Failed to fetch image at " + url, error);
				});

			images.push(image);
		} else {
			if (map[i][0]) {
				ctx.fillStyle = "darkgrey";
				ctx.fillRect(x, y, 100, 100);
			}
		}
	}

	// Wait for all images to load before continuing
	await Promise.allSettled(images)

	console.timeLog("default", "Images drawn…");

	// Then drawing on top of the tiles
	for (let i = 0; i < map.length; i++) {
		const x = (i % 9) * 110 + 50;
		const y = Math.floor(i / 9) * 110 + 50;

		// Tile control
		if (map[i][5] === "light" || map[i][5] === "conflict") {
			// Tint and border
			ctx.lineWidth = 4;
			if (map[i][5] === "light") {
				ctx.fillStyle = colors.light2 + "c4";
				ctx.strokeStyle = colors.light1;
			} else {
				ctx.fillStyle = colors.conflict2 + "c4";
				ctx.strokeStyle = colors.conflict1
			}
			ctx.fillRect(x, y, 100, 100);
			ctx.strokeRect(x, y, 100, 100);

			// Control + score delta, don't draw neutral
			drawText(titilliumWebBold, map[i][5].toUpperCase(), x + 4, y + 18, 18, "white");
			if (map[i][0] !== "LIGHT" && map[i][0] !== "CONFLICT") {
				drawText(exo, formatScore(map[i][4], true), x + 4, y + 32, 13, "white");
			}
		}

		// Difficulty (what the hell is this conditional)
		if (map[i][0] && map[i][0] !== "LIGHT" && map[i][0] !== "CONFLICT" && map[i][0] !== "???") {
			const difficulty = map[i][0].slice(-4, -1);

			if (difficulty !== "FTR" && difficulty !== "ETR" && difficulty !== "BYD") {
				console.log(difficulty);
				throw new Error("Difficulty not one of 'FTR', 'ETR', or 'BYD'");
			};

			// BYD is slightly wider than FTR and ETR
			const lengthModifier = difficulty === "BYD" ? 1 : 0;

			ctx.fillStyle = colors[difficulty];
			ctx.fillRect(x + 68 - lengthModifier, y + 82, 30 + lengthModifier, 16);
			drawText(titilliumWebBold, difficulty, x + 95, y + 95, 14, "white", true);
		}
	}

	const chicken = loadImage("https://assets.glasseater.moe/chicken.png")
		.then(img => {
			ctx.drawImage(img, 0, 800, 204, 320);
			console.timeLog("default", "chicken unleashed");
		});

	await chicken;

	// Bottom Scorebar
	const cutoffs = [
		Math.max(totals[0] / 81 * 1080, 100),
		1080 - Math.max(totals[1] / 81 * 1080, 100)
	];

	ctx.fillStyle = "darkgrey";
	ctx.fillRect(0, 1060, canvas.width, 20);
	ctx.fillStyle = colors.light2;
	ctx.fillRect(0, 1060, cutoffs[0], 20);
	ctx.fillStyle = colors.conflict2;
	ctx.fillRect(cutoffs[1], 1060, 999, 20);

	drawText(titilliumWebBold, "LIGHT " + totals[0], 5, 1075, 14, "white");
	drawText(titilliumWebBold, totals[1] + " CONFLICT", 1075, 1075, 14, "white", true);

	// Title
	drawText(titilliumWebRegular, "Monthly 2025-05: Contested Territory", 50, 40, 28);
	// drawText(titilliumWebRegular, "Last updated: " + new Date().toUTCString(), 510, 40, 14);
	drawText(titilliumWebRegular, "Final Results", 510, 40, 14);

	console.timeLog("default", "Everything else drawn…");

	// Image export
	const img = canvas.toBuffer("image/jpeg");

	console.timeEnd();
	console.log("Image exported!");

	setHeaders({
		"content-type": "image/jpeg",
		"content-length": String(img.length),
		// "cache-control": "public, max-age=300",
	})


	return new Response(img);
}


function drawText(font: opentype.Font, text: string, x: number, y: number, size: number, color = "black", alignRight = false) {
	if (alignRight) {
		x -= font.getAdvanceWidth(text, size);
	}

	const path = font.getPath(text, x, y, size);
	path.fill = color;
	// @ts-expect-error- Typescript doesn't like this very much, but it works
	return path.draw(ctx);
}
