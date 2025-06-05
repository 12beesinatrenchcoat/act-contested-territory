/* eslint-disable no-unreachable */

import { auth } from "google-auth-library";
import { CREDS, SHEET_ID } from "$env/static/private";
import { json } from "@sveltejs/kit";

import finalData from "./data.json";;

const keys = JSON.parse(CREDS);

const client = auth.fromJSON(keys);
// @ts-expect-error - scopes does exist, I don't know what TypeScript is on about
client.scopes = ["https://www.googleapis.com/auth/spreadsheets.readonly"];

const BASE_URL = "https://sheets.googleapis.com/v4/spreadsheets/"

// The map
const mapURL = BASE_URL + SHEET_ID
	+ "/values/_data!A2:G82"
	+ "?majorDimension=ROWS"
	+ "&valueRenderOption=UNFORMATTED_VALUE"
	+ "&prettyPrint=false";

// Additional data and scores
// Map is separate as it uses majorDimension=ROWS
const batchURL = "https://sheets.googleapis.com/v4/spreadsheets/" + SHEET_ID
	+ "/values:batchGet?majorDimension=COLUMNS"
	+ "&ranges=_data2!B1:B3"
	+ "&ranges=_scores_light!R1C2:R33C159"
	+ "&ranges=_scores_conflict!R1C2:R33C159"
	+ "&valueRenderOption=UNFORMATTED_VALUE"
	+ "&prettyPrint=false"

/**
 * @returns {Response<Data>}
 */
export async function GET({ setHeaders }) {
	/* Event is over! */
	setHeaders({
		"cache-control": "public, max-age=604800"
	});
	return json(finalData);

	/* Previously live code follows. */

	const mapPromise = client.request({ url: mapURL });
	const batchPromise = client.request({ url: batchURL });
	let response;

	/** @type {string} */
	let date = "";

	/** @type {[string][]} */
	let map = [];

	/** @type {[number, number, number]} */
	let totals = [-1, -1, -1];

	/** @type {Object<string, [[string, string][], [string, string][]]>}*/
	const leaderboards = {};

	await Promise.all([mapPromise, batchPromise])
		.then(responses => {
			const [mapRes, batchRes] = responses;
			const { valueRanges } = batchRes.data;

			date = batchRes.headers.date;

			map = mapRes.data.values.map((
			/** @type {[string, string|null, string|boolean, number, number, number, string]} */ arr,
			) => {
				if (arr[1] === "null") {
					arr[1] = null;
				}

				// Hide undiscovered tiles
				if (arr[2] === false) {
					arr[0] = "???";
					arr[1] = null;
				}

				if (arr[0] === "") {
					arr[3] = -1;
					arr[4] = -1;
					arr[5] = 0;
				}

				// 0: name, 1: image, 3: light, 4: conflict, 5: delta, 6: control; discovered is ignored
				return [arr[0], arr[1], arr[3], arr[4], arr[5], arr[6]];
			});

			totals = valueRanges[0].values[0].map((/** @type {string} */ val) => {
				return Number(val);
			});

			const lightScores = valueRanges[1].values;
			const conflictScores = valueRanges[2].values;

			for (let i = 0; i < lightScores.length; i += 2) {
				const songName = lightScores[i][0];

				if (songName === "") {
					continue;
				}

				/** @type {[string, string][]} */
				const lightBoard = []
				/** @type {[string, string][]} */
				const conflictBoard = [];

				for (let j = 2; j < 32; j++) {
					const lightPlayer = lightScores[i][j];
					const lightScore = lightScores[i + 1][j];
					const conflictPlayer = conflictScores[i][j];
					const conflictScore = conflictScores[i + 1][j];

					if (lightPlayer && lightScore) {
						lightBoard.push([lightPlayer, lightScore]
						);
					}

					if (conflictPlayer && conflictScore) {
						conflictBoard.push([conflictPlayer, conflictScore]
						);
					}
				}

				leaderboards[songName] = [
					lightBoard,
					conflictBoard,
				];

			}

		})
		.catch(error => {
			console.error("Something went very wrong…", error.message);
			response = new Response("Something went very wrong, please check back later. Ping @12beesinatrenchcoat if this happens after a minute.", {
				status: 500,
				statusText: "fuck"
			})
		});

	// Lack of response means no error!
	if (!response) {
		response = json({
			date,
			map,
			totals,
			leaderboards,
		});

		setHeaders({
			"cache-control": "public, max-age=60"
		});
	}

	return response;
}
