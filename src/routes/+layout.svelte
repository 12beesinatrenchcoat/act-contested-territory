<script lang="ts">
	import Settings from "$lib/Settings.svelte";
	import "./app.css";

	let { children } = $props();
	let settingsInstance: Settings;

	/* Event is over, no longer needed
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
	*/
	const timeUntilEnd = 0;
	const timeUntilEndString = "Event is over!";
</script>

<header>
	<span>
		<!-- Why use JS when you can do slightly cursed things with CSS (this isn't really that cursed) -->
		<input type="checkbox" id="dropdown-check" />
		<label for="dropdown-check">Monthly 2025-05: Contested Territory</label>
		<div id="dropdown">
			<blockquote>In a desperate conflict with a ruthless enemy…</blockquote>
			<p>
				The May 2025 monthly for <strike>InFalsus</strike>
				<a href="https://discord.gg/AWpMV67ud6">Arcaea Community Tournaments</a>
				(Discord).
				<span class="smol">we haven't run a tournament in a while, huh?</span>
			</p>
			<p>
				Claim tiles for your team by setting scores on the specified charts.
				<br />
				A team's total score must beat the other team's total score by 100'000 to
				control the tile. (The difference required decreases by 5'000 for each play
				on the tile, with a minimum of 5'000.) If neither team beats the other, the
				tile is considered neutral.
			</p>

			<p>
				There's more details in the announcement message. Probably. Have fun~
			</p>
			<p>
				Arcaea Community Tournaments is neither affiliated nor endorsed by
				lowiro.
			</p>

			<hr />

			<span id="dropdown-end">
				<span class="ends-in"
					>{timeUntilEnd > 0
						? "Ends in: " + timeUntilEndString
						: "Monthly has ended!"}</span
				>
				<button onclick={() => settingsInstance.showModal()}>Settings</button>
			</span>
		</div>
	</span>

	<button id="settings-button" onclick={() => settingsInstance.showModal()}
		>Settings</button
	>
	<span class="ends-in"
		>{timeUntilEnd > 0
			? "Ends in: " + timeUntilEndString
			: "Monthly has ended!"}</span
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
		z-index: 100;
		background: var(--bg-2);
		color: var(--fg-1);
	}

	#dropdown-check {
		appearance: initial;
		background: inherit;
		border: none;
		width: 1ch;
		margin: 0 1ch 0 0;
		clip-path: none;

		&:checked {
			transform: none;
		}

		&::after {
			content: "▼";
			display: inline-block;
			transition: 0.16s;
			color: var(--fg-1);
		}

		&:checked::after {
			scale: 1 -1;
		}
	}

	#dropdown {
		display: none;
		position: absolute;
		background: var(--bg-0);
		left: 0;
		top: 100%;
		padding: 0.5em 1em;

		& > * {
			margin: 0;
		}

		& > * + * {
			margin-top: 0.5em;
		}
	}

	input,
	label {
		-webkit-user-select: none;
		user-select: none;
		cursor: pointer;
	}

	#dropdown-check:checked + label + #dropdown {
		display: block;
	}

	@media (max-width: 450px) {
		#dropdown > hr {
			display: block;
		}

		#dropdown > #dropdown-end {
			display: flex;
			flex-direction: row;
			justify-content: space-between;
		}

		header > #settings-button {
			display: none;
		}
	}

	@media (max-width: 400px) {
		header > .ends-in {
			display: none;
		}
	}

	hr,
	#dropdown-end {
		display: none;
	}

	#settings-button {
		height: auto;
		margin: -0.25rem;
		padding: 0.25rem 0.5rem;
	}

	header > .ends-in {
		text-align: right;
	}
</style>
