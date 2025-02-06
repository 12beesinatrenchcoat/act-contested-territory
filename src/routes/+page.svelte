<script>
	import Leaderboard from "$lib/Leaderboard.svelte";
	import Tile from "$lib/Tile.svelte";

	const { data } = $props();
	const { map, leaderboard } = data;

	let selectedIndex = $state(-1);
	let selectedName = $state("");
	let selectedValues = $derived(
		selectedIndex ? map.values[selectedIndex] : null,
	);

	const handleChange = (index = -1, tile = "") => {
		selectedIndex = index;
		selectedName = tile;
	};
</script>

<main id="grid">
	{#each map.values as [tile, image, , , , scoreDelta, control], index}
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
		{leaderboard}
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
