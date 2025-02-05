<script>
	let { tile, image, scoreDelta, control, index, open } = $props();
</script>

{#if ["LIGHT", "CONFLICT", ""].includes(tile)}
	<div id={"tile-" + index} class="tile unhoverable">
		<p>{tile}</p>
	</div>
{:else if tile === "???"}
	<div id={"tile-" + index} class="tile undiscovered">
		<p>{tile}</p>
	</div>
{:else}
	{@const title = tile.substring(0, tile.length - 6)}
	{@const difficulty = tile.slice(-5)}
	<button
		id={index}
		class={"tile " + control}
		onclick={() => open(index, tile)}
	>
		<p class="tile-title">{title} {difficulty}</p>
		<img class={difficulty} src={"./images/" + image} alt={tile} />
		<p class="tile-score">{scoreDelta}</p>
	</button>
{/if}

<style>
	.tile {
		aspect-ratio: 1;
		appearance: none;
		display: flex;
		justify-content: center;
		align-items: center;
		filter: brightness(0.98);
		padding: 0;
	}

	.tile > p {
		position: absolute;
		width: max-content;
		display: none;
		pointer-events: none;
		filter: drop-shadow(1px 1px 1px #000) drop-shadow(0 0 3px #0004);
		color: white;
	}

	.tile:not(.unhoverable):not(.undiscovered):hover {
		transform-origin: 1 1;
		transform: scale(1.15);
		filter: brightness(1.02);
		box-shadow: 0 0 8ch 2ch #0006;
		z-index: 1;
		cursor: pointer;
	}

	.tile:hover > p {
		display: block;
	}

	.tile.undiscovered {
		background: darkgrey;
	}

	.tile-title {
		top: -2.25em;
	}

	.tile-score {
		bottom: -1.25em;
		font-family: "Exo", monospace;
	}

	.conflict {
		border: 1ch solid var(--conflict);
	}

	.light {
		border: 1ch solid var(--light);
	}
</style>
