import { base } from "$app/paths";
import { createCanvas, loadImage } from "canvas";
import formatScore from "$lib/formatScore.js"
import opentype from "opentype.js";

let exo: opentype.Font, titilliumWebRegular: opentype.Font, titilliumWebBold: opentype.Font;

const colors = {
	conflict1: "#ae90fb",
	conflict2: "#9168cd",
	conflict3: "#421173",

	light1: "#17b6f8",
	light2: "#209bdd",
	light3: "#122c6f",
}

const canvas = createCanvas(1080, 1080);
const ctx = canvas.getContext("2d");

export async function GET({ fetch, setHeaders }) {
	const { map } = await (await fetch(base + "/api/data")).json() as Data;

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

	ctx.clearRect(0, 0, canvas.width, canvas.height);

	const images = [];

	// All the tiles
	for (let i = 0; i < map.length; i++) {
		const x = (i % 9) * 110 + 50;
		const y = Math.floor(i / 9) * 110 + 50;

		// Tile background
		if (map[i][1] !== null) {
			const url = "https://assets.glasseater.moe/" + map[i][1];
			const image = loadImage(url)
				.then((image) => {
					ctx.drawImage(image, x, y, 100, 100);
				})
				.catch((error) => {
					console.error("Failed to fetch image at " + url, error);
				});

			images.push(image);
		} else {
			ctx.fillStyle = "white";
			ctx.fillRect(x, y, 100, 100);
		}

		// Wait for all images to load before continuing
		await Promise.allSettled(images)

		// Tile control
		if (map[i][5] === "light" || map[i][5] === "conflict") {
			// Tint and border
			ctx.lineWidth = 3;
			if (map[i][5] === "light") {
				ctx.fillStyle = colors.light2 + "c4";
				ctx.strokeStyle = colors.light1;
			} else {
				ctx.fillStyle = colors.conflict2 + "c4";
				ctx.strokeStyle = colors.conflict1
			}
			ctx.fillRect(x, y, 100, 100);
			ctx.strokeRect(x, y, 100, 100);

			// Control + delta
			drawText(titilliumWebBold, map[i][5].toUpperCase(), x + 2, y + 14, 14, "white");
			drawText(exo, formatScore(map[i][4], true), x + 2, y + 28, 12, "white");

		} else {
			// Tile is neutral

		}
	}

	// Title
	drawText(titilliumWebRegular, "Monthly 2025-03: Contested Territory", 50, 40, 28);
	drawText(titilliumWebRegular, "Last updated: " + new Date().toUTCString(), 510, 40, 14);


	// Image export
	const img = canvas.toBuffer("image/png");

	setHeaders({
		"content-type": "image/png",
		"content-length": String(img.length),
	})

	return new Response(img);
}


function drawText(font: opentype.Font, text: string, x: number, y: number, size: number, color?: string) {
	const path = font.getPath(text, x, y, size);
	path.fill = color || "black";
	// @ts-ignore - Typescript doesn't like this very much, but it works
	return path.draw(ctx);
}
