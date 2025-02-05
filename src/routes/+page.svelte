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

	/**
	 * @type {HTMLDialogElement}
	 */
	let leaderboardDialog;

	const handleChange = (index, tile) => {
		selectedIndex = index;
		selectedName = tile;
	};

	$effect(() => {
		if (selectedName) {
			leaderboardDialog.showModal();
			leaderboardDialog.scroll(0, 0);
		} else {
			leaderboardDialog.close();
		}

		console.debug(selectedValues);
	});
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

	<dialog
		id="leaderboard"
		bind:this={leaderboardDialog}
		onclose={() => handleChange("")}
	>
		{#if selectedIndex && selectedName}
			<h1>
				{selectedName}
			</h1>

			<div id="leaderboard-main">
				<div class="light">
					<h2>Light</h2>
					<div class="big-score">{selectedValues[3]}</div>
					<Leaderboard
						headers={["Player", "Score", "Weighted"]}
						data={leaderboard[selectedName].light}
					/>
				</div>

				<div class="conflict">
					<h2>Conflict</h2>
					<div class="big-score">{selectedValues[4]}</div>
					<Leaderboard
						headers={["Player", "Score", "Weighted"]}
						data={leaderboard[selectedName].conflict}
					/>
				</div>
			</div>

			<div>tile id {selectedIndex}</div>
		{/if}

		<div>
			<button onclick={() => leaderboardDialog.close()}>Close</button>
		</div>
	</dialog>
</main>

<style>
	:root {
		--min-scale: 120px;
		--conflict: #6335a1;
		--light: #1b91d1;
	}

	main {
		display: grid;
		grid-template-columns: repeat(9, minmax(var(--min-scale), 1fr));
		gap: 0.1em;
		padding: 4.5em;
		overflow: auto;
	}

	#leaderboard {
		/* Extra padding on the right to account for scrollbar. */
		padding: 1em 5ch 1em 4ch;
		max-height: 90vh;
	}

	#leaderboard-main {
		display: flex;
		gap: 2em;
	}

	#leaderboard-main > * {
		flex: 1 1 0px;
		min-width: 24ch;
		max-width: 50vw;
	}

	.big-score {
		font-size: 2em;
		font-family: "Exo", monospace;
		font-weight: bold;
	}

	.light .big-score {
		color: var(--light);
	}

	.conflict .big-score {
		color: var(--conflict);
	}
</style>
