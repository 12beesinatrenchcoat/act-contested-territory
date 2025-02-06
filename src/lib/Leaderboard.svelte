<script>
	import LeaderboardTable from "./LeaderboardTable.svelte";

	/** @type {HTMLDialogElement} */
	let leaderboardDialog;

	let { selectedIndex, selectedName, selectedValues, leaderboard, close } =
		$props();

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

<dialog bind:this={leaderboardDialog} onclose={() => close()}>
	<div id="leaderboard">
		{#if selectedIndex && selectedName}
			<div id="leaderboard-main">
				<h1>
					{selectedName}
				</h1>

				<div class="light">
					<h2>Light</h2>
					<div class="big-score">{selectedValues[3]}</div>
				</div>

				<div class="conflict">
					<h2>Conflict</h2>
					<div class="big-score">{selectedValues[4]}</div>
				</div>

				{#if leaderboard[selectedName].light.length === 0 && leaderboard[selectedName].conflict.length === 0}
					<p style="grid-column: span 2">Chart is unplayed!</p>
				{:else}
					<LeaderboardTable
						headers={["Player", "Score"]}
						data={leaderboard[selectedName].light}
						scoreHighlighting={true}
					/>

					<LeaderboardTable
						headers={["Player", "Score"]}
						data={leaderboard[selectedName].conflict}
						scoreHighlighting={true}
					/>
				{/if}
			</div>
		{/if}

		<footer>
			<button onclick={() => leaderboardDialog.close()}>Close</button>
			<p>{selectedName} - index {selectedIndex}</p>
		</footer>
	</div>
</dialog>

<style>
	dialog {
		padding: 0 0.5rem 0 1rem;
		min-width: 61.6vw;
		max-width: 90vw;
	}

	#leaderboard {
		overflow-y: clip;
	}

	#leaderboard-main {
		display: grid;
		grid-template-columns: 1fr 1fr;
	}

	#leaderboard-main > h1 {
		grid-column: span 2;
		max-width: 28ch;
	}

	#leaderboard-main div:has(.big-score) {
		position: sticky;
		top: 0;
		background: linear-gradient(#fff 50%, #fff0);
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

	footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin: 1em 0;
	}

	footer > * {
		margin: 0;
	}
</style>
