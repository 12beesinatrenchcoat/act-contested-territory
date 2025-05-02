<script lang="ts">
	import LeaderboardTable from "./LeaderboardTable.svelte";
	import formatScore from "$lib/formatScore";

	let leaderboardDialog: HTMLDialogElement;

	let { selectedIndex, selectedName, selectedValues, leaderboards, close } =
		$props();

	const bigScoreWeight = (teamScore: number, opponentScore: number) => {
		if (teamScore > opponentScore) {
			return 500 + Math.min((teamScore - opponentScore) / 25_000_000, 1) * 250;
		} else {
			return 400;
		}
	};

	$effect(() => {
		if (selectedName) {
			leaderboardDialog.showModal();
			leaderboardDialog.scroll(0, 0);
		} else {
			leaderboardDialog.close();
		}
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
					<div
						class="big-score"
						style={"font-weight:" +
							bigScoreWeight(selectedValues[2], selectedValues[3])}
					>
						{formatScore(selectedValues[2])}
					</div>
				</div>

				<div class="conflict">
					<h2>Conflict</h2>
					<div
						class="big-score"
						style={"font-weight:" +
							bigScoreWeight(selectedValues[3], selectedValues[2])}
					>
						{formatScore(selectedValues[3])}
					</div>
				</div>

				{#if leaderboards[selectedName][0].length === 0 && leaderboards[selectedName][1].length === 0}
					<p style="grid-column: span 2">Chart is unplayed!</p>
				{:else}
					<LeaderboardTable
						data={leaderboards[selectedName][0]}
						scoreHighlighting={true}
					/>

					<LeaderboardTable
						data={leaderboards[selectedName][1]}
						scoreHighlighting={true}
					/>
				{/if}
			</div>
		{/if}

		<footer>
			<button onclick={() => leaderboardDialog.close()}>Close</button>
		</footer>
	</div>
</dialog>

<style>
	dialog {
		padding: 0 1rem;
	}

	#leaderboard {
		overflow-y: clip;
	}

	#leaderboard-main {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}

	#leaderboard-main > h1 {
		grid-column: span 2;
		max-width: 28ch;
		margin: 0.5em 1ch 0.1em 0;
	}

	#leaderboard-main div:has(.big-score) {
		position: sticky;
		top: 0;
		width: 100%;
		background: linear-gradient(var(--bg-0) 50%, #fff0);
	}

	.big-score {
		font-size: 2em;
		font-family: "Exo", monospace;
		font-weight: attr(--data-weight, 400);
		text-shadow: 0 0 8px var(--bg-0);
		margin: 0 1rem 0 0;
	}

	.light .big-score {
		color: var(--light-2);
	}

	.conflict .big-score {
		color: var(--conflict-2);
	}

	footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
		position: sticky;
		width: 100%;
		bottom: 0rem;
		margin: 1em 0 0;
		background: linear-gradient(#fff0, var(--bg-0) 50%);
	}

	footer > button {
		flex-grow: 1;
		padding: 1ch;
		margin: 0 -0.5em;
		border: none;
		clip-path: polygon(1em 0, calc(100% - 1em) 0, 100% 100%, 0 100%);
	}
</style>
