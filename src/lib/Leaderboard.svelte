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
		transition: opacity 0.25s;
		padding: 0 0.5rem 0 1rem;
		min-width: 61.6vw;
		max-width: 96vw;
	}

	@media (prefers-reduced-motion: no-preference) {
		dialog[open] {
			animation: open 0.25s forwards;
		}

		dialog[open]::backdrop {
			/* Can't animate this, so using box-shadow instead */
			/* <3 https://stackoverflow.com/a/71764440 */
			background: transparent;
		}

		@keyframes open {
			from {
				opacity: 0;
				transform: scale(1.1);
				box-shadow: 0 0 0 100vw #0000;
			}
			to {
				opacity: 1;
				transform: none;
				box-shadow: 0 0 0 100vw #0006;
			}
		}
	}

	@media (prefers-reduced-motion) {
		dialog[open]::backdrop {
			background: #0006;
		}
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
		margin: 0.5em 0 0.1em;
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
		text-shadow: 0 0 4px #fff;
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
		position: sticky;
		padding: 1rem 0;
		width: 100%;
		bottom: 0rem;
		background: linear-gradient(#fff0, #fff 50%);
	}

	footer > * {
		margin: 0;
	}
</style>
