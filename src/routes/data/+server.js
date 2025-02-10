import { auth } from "google-auth-library";
import { CREDS, SHEET_ID } from "$env/static/private";
import { json } from "@sveltejs/kit";

const keys = JSON.parse(CREDS);

const client = auth.fromJSON(keys);
// @ts-ignore
client.scopes = ["https://www.googleapis.com/auth/spreadsheets.readonly"];

// The tilemap
const mapURL = "https://sheets.googleapis.com/v4/spreadsheets/" + SHEET_ID
	+ "/values/_data!A2:G82?majorDimension=ROWS";
// Additional data (total tiles)
const totalsURL = "https://sheets.googleapis.com/v4/spreadsheets/" + SHEET_ID
	+ "/values/_data2!B1:B3?majorDimension=COLUMNS";

// Scores
const lightScoresURL = "https://sheets.googleapis.com/v4/spreadsheets/" + SHEET_ID
	+ "/values/_scores_light!R1C2:R33C159?majorDimension=COLUMNS";

const conflictScoresURL = "https://sheets.googleapis.com/v4/spreadsheets/" + SHEET_ID
	+ "/values/_scores_conflict!R1C2:R33C159?majorDimension=COLUMNS";

const mapPromise = client.request({ url: mapURL });
const totalsPromise = client.request({ url: totalsURL });
const lightScoresPromise = client.request({ url: lightScoresURL });
const conflictScoresPromise = client.request({ url: conflictScoresURL });

/** @type {[string][]} */
let map = [];

/** @type {[number, number, number]} */
let totals = [-1, -1, -1];

/** @type {Object<string, [[string, string][], [string, string][]]>}*/
const leaderboards = {};

await Promise.all([mapPromise, totalsPromise, lightScoresPromise, conflictScoresPromise])
	.then(responses => {
		const [valuesRes, totalsRes] = responses;

		map = valuesRes.data.values.map((/** @type {(string|null)[]} */ arr) => {
			if (arr[2] === "FALSE") {
				arr[0] = "???";
				arr[1] = null;
			}
			return arr;
		});

		totals = totalsRes.data.values[0].map((/** @type {string} */ val) => {
			return Number(val);
		});

		const lightScores = responses[2].data.values;
		const conflictScores = responses[3].data.values;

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
					conflictBoard.push([lightPlayer, lightScore]
					);
				}
			}

			leaderboards[songName] = [
				lightBoard,
				conflictBoard,
			];

		}

	})


export function GET() {
	return json({
		time: Date.now(),
		map,
		totals,
		leaderboards,
	}
	);
}
