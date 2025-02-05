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

<dialog bind:this={leaderboardDialog} onclose={() => close("")}>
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

				<LeaderboardTable
					headers={["Player", "Score", "Weighted"]}
					data={leaderboard[selectedName].light}
					pureMemories={true}
				/>

				<LeaderboardTable
					headers={["Player", "Score", "Weighted"]}
					data={leaderboard[selectedName].conflict}
					pureMemories={true}
				/>
			</div>

			<div>tile id {selectedIndex}</div>
		{/if}

		<div>
			<button onclick={() => leaderboardDialog.close()}>Close</button>
		</div>
	</div>
</dialog>

<style>
	dialog {
		padding: 0 0.5rem 0 1rem;
		width: 96vw;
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
</style>
