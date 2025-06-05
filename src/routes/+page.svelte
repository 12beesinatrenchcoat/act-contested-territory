<script>
	// import { onMount } from "svelte";
	// import { invalidate } from "$app/navigation";
	// import { base } from "$app/paths";

	import Leaderboard from "$lib/Leaderboard.svelte";
	import Tile from "$lib/Tile.svelte";
	import Footer from "$lib/Footer.svelte";

	const { data } = $props();
	const { totals, map, leaderboards } = data;

	let selectedIndex = $state(-1);
	let selectedName = $state("");
	let selectedValues = $derived(selectedIndex ? map[selectedIndex] : null);

	const handleChange = (index = -1, tile = "") => {
		selectedIndex = index;
		selectedName = tile;
	};

	// onMount(() => {
	// 	const interval = setInterval(() => {
	// 		try {
	// 			console.log("fetching new data");
	// 			invalidate(base + "/api/data");
	// 		} catch (error) {
	// 			console.error("Failed to fetch new data", error);
	// 		}
	// 	}, 90000);

	// 	return () => clearInterval(interval);
	// });

	const description =
		"In a desperate conflict with a ruthless enemy…\nA monthly event for the Arcaea Community Tournaments Discord server. Not affiliated with lowiro.";
</script>

<svelte:head>
	<!-- Ensure url has a trailing slash. <3 https://github.com/pixelastic/ensure-url-trailing-slash -->
	<script>
		(function () {
			const {
				protocol: n,
				host: o,
				pathname: t,
				search: a,
				hash: h,
			} = window.location;
			t.endsWith("/") ||
				t.endsWith(".html") ||
				window.location.replace(`${n}//${o}${t}/${a}${h}`);
		})();
	</script>

	<title>
		[Light {totals[0]} - Conflict {totals[1]}] Contested Territory - ACT Monthly
		2025-05
	</title>

	<meta name="description" content={description} />
	<meta property="og:title" content="Monthly 2025-04: Contested Territory" />
	<meta property="og:description" content={description} />
	<meta property="og:site_name" content="Arcaea Community Tournaments" />
	<meta
		property="og:image"
		content="https://act.glasseater.moe/contested-territory/icon.svg"
	/>
</svelte:head>

<main id="grid">
	{#each map as [tile, image, , , scoreDelta, control], index}
		<Tile {tile} {image} {scoreDelta} {control} {index} open={handleChange} />
	{/each}

	<Leaderboard
		{selectedIndex}
		{selectedName}
		{selectedValues}
		{leaderboards}
		close={handleChange}
	/>
</main>

<Footer {totals} />

<style>
	main {
		display: grid;
		grid-template-columns: repeat(9, calc(128px * var(--scale, 1)));
		gap: 0.1rem;
		padding: 4.5em;
		overflow: auto;
	}
</style>
