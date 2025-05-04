<script lang="ts">
	import { Image } from "@unpic/svelte";
	import formatScore from "$lib/formatScore";

	const options = { cloudflare: { domain: "assets.glasseater.moe" } };
	const breakpoints = [128, 256];

	let { tile, image, scoreDelta, control, index, open } = $props();
</script>

{#if ["LIGHT", "CONFLICT", ""].includes(tile)}
	<div id={index} class={"tile base unhoverable " + tile.toLowerCase()}>
		<p>{tile}</p>
	</div>
{:else if tile === "???"}
	<div id={index} class="tile undiscovered">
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
		<Image
			src={image}
			alt={tile}
			aspectRatio="1"
			fallback="cloudflare"
			{options}
			{breakpoints}
			priority
		/>
		<p class="tile-score">{formatScore(scoreDelta, true)}</p>
	</button>
{/if}

<style>
	/* Grid rules are in /src/routes/+page.svelte */
	.tile {
		aspect-ratio: 1;
		width: 100%;
		height: 100%;

		appearance: none;
		display: flex;
		justify-content: center;
		align-items: center;
		padding: 0;
		position: relative;

		font-size: calc(1em * var(--scale, 1));
		transition: transform 0.15s;
	}

	p {
		margin: 0;
		position: absolute;
		width: max-content;
		display: none;
		pointer-events: none;
		text-shadow: 1px 1px 2px #000;
		color: white;
	}

	.base p {
		display: block;
		z-index: 20;
		font-size: 150%;
		font-weight: 700;
		color: #fff;
		text-shadow: none;
		z-index: 2;
	}

	.tile:not(.unhoverable):hover {
		transform: scale(1.15);
		z-index: 1;
		cursor: pointer;
	}

	.tile:not(.unhoverable)::after {
		content: "";
		position: absolute;
		width: 100%;
		height: 100%;
		box-shadow: 0 0 4ch 0.5ch var(--shadow);
		opacity: 0;
		transition: opacity 0.15s;
	}

	.tile:not(.unhoverable):hover::after {
		opacity: 1;
	}

	.tile.unhoverable:hover,
	.tile.undiscovered:hover {
		cursor: default;
	}

	.tile:hover > p {
		display: block;
		z-index: 100;
		-webkit-user-select: none;
		user-select: none;
	}

	.tile.neutral,
	.tile.undiscovered {
		background: var(--bg-3);
	}

	.tile.undiscovered {
		opacity: 0.75;
	}

	.tile.undiscovered > p {
		color: var(--fg-2);
		text-shadow: none;
	}

	.tile-title {
		top: -1.25em;
	}

	.tile-score {
		bottom: -1.25em;
		font-family: "Exo", monospace;
	}

	.light {
		border: 0.25rem solid var(--light-1);
	}

	.conflict {
		border: 0.25rem solid var(--conflict-1);
	}

	.neutral {
		border: none;
	}

	.light::before,
	.light::after,
	.conflict::before,
	.conflict::after {
		display: flex;
		position: absolute;
		content: "";
		left: 0;
		right: 0;
		top: 0;
		bottom: 0;
		z-index: 0;
	}

	.light:hover::before,
	.light:hover::after,
	.conflict:hover::before,
	.conflict:hover::after {
		opacity: 0.15;
		transition: opacity 0.33s;
	}

	.light,
	.light::before {
		background: var(--light-2);
	}

	.conflict,
	.conflict::before {
		background: var(--conflict-3);
	}

	.light::before,
	.conflict::before {
		opacity: 0.616;
	}

	.light::after,
	.conflict::after {
		font-weight: 700;
		color: white;
	}

	.light:not(.base)::after {
		margin-left: 0.25ch;
		content: "LIGHT";
		text-align: left;
	}

	.conflict:not(.base)::after {
		margin-right: 0.25ch;
		content: "CONFLICT";
		justify-content: end;
		align-items: end;
	}
</style>
