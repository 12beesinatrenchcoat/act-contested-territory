<script lang="ts">
	import { Image } from "@unpic/svelte";
	import formatScore from "$lib/formatScore";

	const options = { cloudflare: { domain: "assets.glasseater.moe" } };
	const breakpoints = [128, 256];

	let { tile, image, scoreDelta, control, index, open } = $props();
</script>

{#if ["LIGHT", "CONFLICT", ""].includes(tile)}
	<!-- The bases. -->
	<div id={index} class={"tile base unhoverable " + tile.toLowerCase()}></div>
{:else if tile === "???"}
	<!-- Undiscovered tile.-->
	<div id={index} class="tile undiscovered">
		<p>???</p>
	</div>
{:else}
	<!-- An actual song. -->
	{@const title = tile.substring(0, tile.length - 6)}
	{@const difficulty = tile.slice(-5).slice(1, 4)}
	<button
		id={index}
		class={"tile " + control}
		onclick={() => open(index, tile)}
	>
		<!-- Always displayed -->
		<p class="difficulty {difficulty.toLowerCase()}">{difficulty}</p>
		<Image
			src={image}
			alt={tile}
			aspectRatio="1"
			fallback="cloudflare"
			{options}
			{breakpoints}
			priority
		/>
		<!-- Only displayed on hover -->
		<p class="title">{title} [{difficulty}]</p>
		<p class="score">{formatScore(scoreDelta, true)}</p>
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

		&:before,
		&:after {
			position: absolute;
			left: 0;
			right: 0;
			top: 0;
			bottom: 0;
			text-align: left;
			font-size: 1.15em;
			font-weight: 600;
			color: white;
			transition: opacity 0.15s;
		}

		/* Performance hack for shadow animation. */
		&:before {
			content: "";
			box-shadow: 0 0 2em 2em #000;
			opacity: 0;
		}

		&:after {
			transition: all 0.33s;
			line-height: 0.75em;
		}

		&:hover:before {
			opacity: 0.5;
		}

		&:hover:after {
			border-width: 0.1em !important;
			background: transparent !important;
		}
	}

	.tile.undiscovered {
		cursor: not-allowed !important;
	}

	.tile:not(.unhoverable):hover {
		transform: scale(1.15);
		z-index: 9;
		cursor: pointer;
	}

	.tile.unhoverable:hover {
		&:before,
		&:after {
			display: none !important;
			opacity: 0 !important;
		}
	}

	.tile.conflict {
		background: var(--conflict-1);

		&:after {
			border: 0.3em solid var(--conflict-2);
			background: var(--conflict-2t);
			content: "CONFLICT";
		}
	}

	.tile.light {
		background: var(--light-1);

		&:after {
			border: 0.3em solid var(--light-2);
			background: var(--light-2t);
			content: "LIGHT";
		}
	}

	p {
		margin: 0;
		position: absolute;
		width: max-content;
		display: none;
		pointer-events: none;
		text-shadow: 1px 1px 4px #000;
		font-size: 1.15em;
		color: white;
	}

	.tile:hover p {
		display: block;
	}

	.difficulty {
		display: block !important;
		right: 0;
		bottom: 0;
		padding: 0.2ch 0.4ch 0.2ch 1ch;
		clip-path: polygon(0.8ch 0, 100% 0, 100% 100%, 0 100%);
		z-index: 8;

		font-size: 1em;
		font-weight: bold;
		text-shadow: none;

		&.ftr {
			background: var(--ftr);
		}

		&.etr {
			background: var(--etr);
		}

		&.byd {
			background: var(--byd);
		}
	}

	.title {
		bottom: calc(100% + 0.1em);
	}

	.score {
		bottom: -1.2em;
		font-family: "Exo", monospace;
	}

	.tile.undiscovered {
		background: var(--bg-2);
	}
</style>
