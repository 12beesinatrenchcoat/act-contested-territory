<script lang="ts">
	import Settings from "$lib/Settings.svelte";
	import "./app.css";

	let { children } = $props();
	let settingsInstance: Settings;

	let now = $state(Date.now());
	let timeUntilEnd = $derived(1748822400_000 - now);
	let timeUntilEndString = $derived(
		Math.floor(timeUntilEnd / 86_400_000) +
			"d " +
			Math.floor((timeUntilEnd % 86_400_000) / 3_600_000) +
			"h " +
			Math.floor(((timeUntilEnd % 86_400_000) % 3_600_000) / 60_000) +
			"m " +
			Math.floor((((timeUntilEnd % 86_400_000) % 3_600_000) % 60_000) / 1_000) +
			"s "
	);

	setInterval(() => (now = Date.now()), 500);
</script>

<header>
	<span>ACT Monthly 2025-05: Contested Territory</span>
	<button id="settings-button" onclick={() => settingsInstance.showModal()}
		>Settings</button
	>
	<span id="ends-in"
		>{timeUntilEnd > 0
			? "Monthly ends in: " + timeUntilEndString
			: "Monthly is over!"}</span
	>
</header>

<Settings bind:this={settingsInstance} />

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

	#settings-button {
		height: auto;
		margin: -0.25rem;
		padding: 0.25rem 0.5rem;
		background: var(--bg-3);
		color: var(--fg-1);
		border: none;

		&:hover {
			background: var(--bg-3) linear-gradient(#0003);
		}

		&:active {
			background: var(--bg-3) linear-gradient(#0006);
		}
	}

	#ends-in {
		min-width: 26ch;
		text-align: right;
	}
</style>
