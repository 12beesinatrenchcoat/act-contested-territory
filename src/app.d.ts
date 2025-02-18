// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	interface Data {
		date: string;
		map: [string, string?, number, number, number, string][];
		totals: [number, number, number];
		leaderboards: {
			[tileName: string]: [string, number][]
		}
	}
}

export {};
