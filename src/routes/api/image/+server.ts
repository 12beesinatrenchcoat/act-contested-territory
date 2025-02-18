import { base } from "$app/paths";
import { registerFont } from "canvas";
import { createCanvas, loadImage } from "canvas";
import formatScore from "$lib/formatScore.js"

const { dirname } = import.meta;



const colors = {
	conflict1: "#ae90fb",
	conflict2: "#9168cd",
	conflict3: "#421173",

	light1: "#17b6f8",
	light2: "#209bdd",
	light3: "#122c6f",
}

export async function GET({ fetch, setHeaders }) {
	const { map } = await (await fetch(base + "/api/data")).json() as Data;

	const canvas = createCanvas(1080, 1080);
	const ctx = canvas.getContext("2d");
	registerFont(dirname + "/Exo-Regular.ttf", { family: "Exo" })
	registerFont(dirname + "/TitilliumWeb-Bold.ttf", { family: "Titillium Web", weight: "700" })
	registerFont(dirname + "/TitilliumWeb-Regular.ttf", { family: "Titillium Web", weight: "400" })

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
			// Tint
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
			ctx.font = "bold 14px Titillium Web"
			ctx.fillStyle = "white";
			ctx.textAlign = "start";
			ctx.textBaseline = "top";
			ctx.fillText(map[i][5].toUpperCase(), x + 1, y - 3);
			ctx.font = "12px Exo";
			ctx.fillText(formatScore(map[i][4], true), x + 1, y + 12)
		} else {
			// Tile is neutral

		}
	}

	// Title
	ctx.font = "30px Titillium Web";
	ctx.textAlign = "left";
	ctx.textBaseline = "alphabetic";
	ctx.fillStyle = "black"
	ctx.fillText("Contested Territory", 50, 40);


	// Image export
	const img = canvas.toBuffer("image/png");

	setHeaders({
		"content-type": "image/png",
		"content-length": String(img.length),
	})

	return new Response(img);
}
