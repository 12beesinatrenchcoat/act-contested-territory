<script>
	import { invalidate } from "$app/navigation";
	import { onMount } from "svelte";
	import "./app.css";
	import { base } from "$app/paths";

	let { data, children } = $props();
	const { totals } = data;

	let now = $state(Date.now());
	let timeUntilEnd = $derived(1746144000000 - now);
	let timeUntilEndString = $derived(
		Math.floor(timeUntilEnd / 86_400_000) +
			"d " +
			Math.floor((timeUntilEnd % 86_400_000) / 3_600_000) +
			"h " +
			Math.floor(((timeUntilEnd % 86_400_000) % 3_600_000) / 60_000) +
			"m " +
			Math.floor(
				(((timeUntilEnd % 86_400_000) % 3_600_000) % 60_000) / 1_000,
			) +
			"s ",
	);

	setInterval(() => (now = Date.now()), 250);

	onMount(() => {
		const interval = setInterval(() => {
			console.log("fetching new data");
			invalidate(base + "/data");
		}, 90000);

		return () => clearInterval(interval);
	});
</script>

<header>
	<span>ACT Monthly 2025-04: Contested Territory</span>
	<span
		>{timeUntilEnd > 0
			? "Event ends in: " + timeUntilEndString
			: "Event is over!"}</span
	>
</header>

{@render children()}

<footer>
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
	header {
		display: flex;
		justify-content: space-between;
		position: sticky;
		padding: 0.25rem 0.5rem;
		top: 0;
		left: 0;
		right: 0;
		z-index: 99;
		background: var(--bg-2);
		backdrop-filter: blur(12px);
		flex-wrap: wrap;
	}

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
		color: white;
		min-width: 2ch;
		display: flex;
		justify-content: space-between;
		padding: 0.25rem 1ch;
	}

	#light {
		background: var(--light-2);
		text-align: right;
	}

	#conflict {
		background: var(--conflict-2);
	}

	#light,
	#conflict {
		min-width: 12ch;
	}

	#neutral {
		background: #444c;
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
</style>
