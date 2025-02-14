<script>
	import "./app.css";

	let { children } = $props();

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
</style>
