import { auth } from "google-auth-library";
import { CREDS, SHEET_ID } from "$env/static/private";
import { json } from "@sveltejs/kit";

const keys = JSON.parse(CREDS);

const client = auth.fromJSON(keys);
client.scopes = ["https://www.googleapis.com/auth/spreadsheets.readonly"];

// The tilemap
const url1 = "https://sheets.googleapis.com/v4/spreadsheets/" + SHEET_ID
	+ "/values/_data!A2:G82?majorDimension=ROWS";
// Additional data (total tiles)
const url2 = "https://sheets.googleapis.com/v4/spreadsheets/" + SHEET_ID
	+ "/values/_data2!B1:B3?majorDimension=COLUMNS";

const res1 = await client.request({ url: url1 });
const res2 = await client.request({ url: url2 });

// Hide undiscovered tiles from endpoint

let values = res1.data.values.map(arr => {
	if (arr[2] === "FALSE") {
		arr[0] = "???"
		arr[1] = null;
	}

	return arr;
});

let totals = res2.data.values[0].map(val => {
	return Number(val);
})


export function GET() {
	return json({
		time: Date.now(),
		values,
		totals,
	}
	);
}
