export const load = async ({ fetch }) => {
	const map_res = await fetch("/map");
	const leaderboard_res = await fetch("/leaderboard");

	const map = await map_res.json();
	const leaderboard = await leaderboard_res.json();

	return { map, leaderboard };
}
