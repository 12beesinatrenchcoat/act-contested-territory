<script lang="ts">
	import LeaderboardTable from "./LeaderboardTable.svelte";
	import formatScore from "$lib/formatScore";
	import Dialog from "./Dialog.svelte";

	let dialogInstance: Dialog;

	// Used on mobile devices where there's only enough width for one leaderboard
	let displayedLeaderboard = $state(0);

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
			dialogInstance.showModal();
		} else {
			dialogInstance.close();
		}
	});
</script>

<Dialog bind:this={dialogInstance} onclose={() => close()}>
	{#if selectedIndex && selectedName}
		<h1>{selectedName}</h1>

		<div id="leaderboard-headers">
			<button class="light" onclick={() => (displayedLeaderboard = 0)}>
				<h2 class={!displayedLeaderboard ? "active-leaderboard" : ""}>Light</h2>
				<div
					class="big-score"
					style={"font-weight:" +
						bigScoreWeight(selectedValues[2], selectedValues[3])}
				>
					{formatScore(selectedValues[2])}
				</div>
			</button>

			<button class="conflict" onclick={() => (displayedLeaderboard = 1)}>
				<h2 class={displayedLeaderboard ? "active-leaderboard" : ""}>
					Conflict
				</h2>
				<div
					class="big-score"
					style={"font-weight:" +
						bigScoreWeight(selectedValues[3], selectedValues[2])}
				>
					{formatScore(selectedValues[3])}
				</div>
			</button>
		</div>

		{#if leaderboards[selectedName][0].length === 0 && leaderboards[selectedName][1].length === 0}
			<p>Chart is unplayed…</p>
		{:else}
			<div id="leaderboard-tables">
				<LeaderboardTable
					data={leaderboards[selectedName][0]}
					scoreHighlighting={true}
				/>
				<LeaderboardTable
					data={leaderboards[selectedName][1]}
					scoreHighlighting={true}
				/>
			</div>
			<div id="leaderboard-tables-mobile">
				{#if displayedLeaderboard === 0}
					<LeaderboardTable
						data={leaderboards[selectedName][0]}
						scoreHighlighting={true}
					/>
				{:else}
					<LeaderboardTable
						data={leaderboards[selectedName][1]}
						scoreHighlighting={true}
					/>
				{/if}
			</div>
		{/if}
	{/if}
</Dialog>

<style>
	* {
		overflow: none;
	}

	h1 {
		margin: 0.5em 0 0;
	}

	#leaderboard-headers {
		position: sticky;
		top: -1em;
		background: linear-gradient(var(--bg-0) 50%, #fff0);
	}

	#leaderboard-headers,
	#leaderboard-tables {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1ch;
		justify-content: center;
		align-content: center;
	}

	#leaderboard-tables-mobile {
		display: none;
	}

	.big-score {
		font-size: 2em;
		font-family: "Exo", monospace;
		font-weight: attr(--data-weight, 400);
		text-shadow: 0 0 8px var(--bg-0);
		margin: 0 1rem 0 0;
	}

	button.light,
	button.conflict {
		border: none;
		background: inherit;
		text-align: left;
		color: inherit;
		outline: none;
	}

	.light .big-score {
		color: var(--light-2);
	}

	.conflict .big-score {
		color: var(--conflict-2);
	}

	@media (max-width: 550px) {
		h2.active-leaderboard::after {
			content: "◆";
			margin-left: 0.5ch;
		}

		#leaderboard-tables {
			display: none;
		}

		#leaderboard-tables-mobile {
			display: block;
		}
	}
</style>
