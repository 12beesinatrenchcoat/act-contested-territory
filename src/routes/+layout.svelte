<script>
	import "../app.css";
	let { data, children } = $props();
	const { map, leaderboard } = data;

	const { totals } = map;

	let now = $state(Date.now());
	let timeUntilEnd = $derived(1738454400000 - now);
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

	setInterval(() => (now = Date.now()), 500);
</script>

<header>
	<span>ACT Monthly 2025-01: Contested Territory</span>
	<span
		>{timeUntilEnd > 0
			? "Event ends in: " + timeUntilEndString
			: "Event is over!"}</span
	>
</header>

{@render children()}

<footer>
	<div id="light" style={`width:${(totals[0] / 81) * 100}%`}>{totals[0]}</div>
	<div id="neutral">{totals[2]}</div>
	<div id="conflict" style={`width:${(totals[1] / 81) * 100}%`}>
		{totals[1]}
	</div>
</footer>

<style>
	:root {
		--conflict: #6335a1;
		--light: #1b91d1;
	}

	header {
		display: flex;
		justify-content: space-between;
		position: sticky;
		padding: 0.5em;
		top: 0;
		left: 0;
		right: 0;
		z-index: 99;

		background: #fffc;
	}

	footer {
		display: flex;
		justify-content: space-between;
		position: sticky;
		bottom: 0;
		left: 0;
		right: 0;
		background: #fffc;
		z-index: 99;
	}

	footer > * {
		color: white;
		min-width: 2ch;
	}

	#light {
		background: var(--light);
		text-align: right;
		padding-right: 1ch;
	}

	#conflict {
		background: var(--conflict);
		padding-left: 1ch;
	}

	#neutral {
		background: #444c;
		text-align: center;
		flex-grow: 1;
	}
</style>
