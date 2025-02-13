<script>
	import Leaderboard from "$lib/Leaderboard.svelte";
	import Tile from "$lib/Tile.svelte";

	const { data } = $props();
	const { totals, map, leaderboards } = data;

	let selectedIndex = $state(-1);
	let selectedName = $state("");
	let selectedValues = $derived(selectedIndex ? map[selectedIndex] : null);

	const handleChange = (index = -1, tile = "") => {
		selectedIndex = index;
		selectedName = tile;
	};

	const description =
		"In a desperate conflict with a ruthless enemy…\nA monthly event for the Arcaea Community Tournaments Discord server. Not affiliated with lowiro.";
</script>

<svelte:head>
	<title>
		ACT Contested Territory - Light {totals[0]} : {totals[1]} Conflict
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
		<Tile
			{tile}
			{image}
			{scoreDelta}
			{control}
			{index}
			open={handleChange}
		/>
	{/each}

	<Leaderboard
		{selectedIndex}
		{selectedName}
		{selectedValues}
		{leaderboards}
		close={handleChange}
	/>
</main>

<style>
	:root {
		--min-scale: 120px;
		--conflict: #7441b6;
		--light: #1b91d1;
	}

	main {
		display: grid;
		grid-template-columns: repeat(9, minmax(var(--min-scale), 1fr));
		gap: 0.1rem;
		padding: 4.5em;
		overflow: auto;
	}
</style>
