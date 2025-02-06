import { auth } from "google-auth-library";
import { CREDS, SHEET_ID } from "$env/static/private";
import { json } from "@sveltejs/kit";

const keys = JSON.parse(CREDS);

const client = auth.fromJSON(keys);
client.scopes = ["https://www.googleapis.com/auth/spreadsheets.readonly"];

const url_light = "https://sheets.googleapis.com/v4/spreadsheets/" + SHEET_ID
	+ "/values/_scores_light!R1C2:R33C159?majorDimension=COLUMNS";

const url_conflict = "https://sheets.googleapis.com/v4/spreadsheets/" + SHEET_ID
	+ "/values/_scores_conflict!R1C2:R33C159?majorDimension=COLUMNS";

const res_light = await client.request({ url: url_light });
const res_conflict = await client.request({ url: url_conflict });

const light = res_light.data.values;
const conflict = res_conflict.data.values;

const output = {};

for (let i = 0; i < light.length; i += 2) {
	const songName = light[i][0];

	if (songName === "") {
		continue;
	}

	const lightBoard = [];
	const conflictBoard = [];

	for (let j = 2; j < 32; j++) {
		const lightPlayer = light[i][j];
		const lightScore = light[i + 1][j];
		const conflictPlayer = conflict[i][j];
		const conflictScore = conflict[i + 1][j];

		if (lightPlayer && lightScore) {
			lightBoard.push({
				player: lightPlayer,
				score: lightScore,
			});
		}

		if (conflictPlayer && conflictScore) {
			conflictBoard.push({
				player: conflictPlayer,
				score: conflictScore,
			})
		}
	}

	output[songName] = {
		light: lightBoard,
		conflict: conflictBoard,
	}

}

export function GET() {
	return json({
		...output,
	});
};
