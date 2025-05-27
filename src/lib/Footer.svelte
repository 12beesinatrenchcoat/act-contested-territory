<script lang="ts">
	import { Image } from "@unpic/svelte";
	let { totals = [0, 0, 0] } = $props();
</script>

<footer>
	<div id="chicken">
		<Image
			id="chicken"
			src="https://assets.glasseater.moe/chicken.png"
			alt="A photo of a chicken."
			width="200"
			options={{ cloudflare: { domain: "assets.glasseater.moe" } }}
			fallback="cloudflare"
		/>
	</div>
	<div
		id="light"
		class:winning={totals[0] > totals[1]}
		class:losing={totals[0] < totals[1] - 4}
		style={`width:${(totals[0] / 81) * 100}%`}
	>
		<span>LIGHT</span>
		{totals[0]}
	</div>
	<div id="neutral" class:nodisplay={totals[2] === 0}>
		{totals[2]} <span>left</span>
	</div>
	<div
		id="conflict"
		class:winning={totals[1] > totals[0]}
		class:losing={totals[1] < totals[0] - 4}
		style={`width:${(totals[1] / 81) * 100}%`}
	>
		{totals[1]}
		<span>CONFLICT</span>
	</div>
</footer>

<style>
	footer {
		display: flex;
		justify-content: space-between;
		position: sticky;
		bottom: 0;
		left: 0;
		right: 0;
		background: var(--bg-2);
		z-index: 99;
	}

	footer > * {
		min-width: 2ch;
		display: flex;
		justify-content: space-between;
		padding: 0.25rem 1ch;
	}

	#light {
		background: var(--light-1);
		text-align: right;
	}

	#conflict {
		background: var(--conflict-1);
	}

	#light,
	#conflict {
		min-width: 12ch;
		color: black;
	}

	#neutral {
		background: #444c;
		color: white;
		text-align: center;
		flex-grow: 1;
		justify-content: center;
		gap: 0.5ch;
	}

	.nodisplay {
		display: none;
	}

	.winning {
		font-weight: 700;
		filter: brightness(1.1) saturate(1.1);
	}

	.losing {
		filter: saturate(0.7);
	}

	#chicken {
		position: absolute;
		left: 0;
		bottom: 0;
		z-index: -99;
		pointer-events: none;
	}
</style>
