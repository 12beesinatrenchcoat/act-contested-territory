<script lang="ts">
	import { onMount } from "svelte";
	import "./app.css";

	let { children } = $props();
	let dialog: HTMLDialogElement;

	let theme = $state("system");
	let scale = $state(1);
	let animations = $state(true);
	let reducedMotion = false;

	let bumpscosityIndex = $state(0);
	const bumpscosityValues = [0, 1, 12, 50, 76, 100, 1000];

	let now = $state(Date.now());
	let timeUntilEnd = $derived(1746144000000 - now);
	let timeUntilEndString = $derived(
		Math.floor(timeUntilEnd / 86_400_000) +
			"d " +
			Math.floor((timeUntilEnd % 86_400_000) / 3_600_000) +
			"h " +
			Math.floor(((timeUntilEnd % 86_400_000) % 3_600_000) / 60_000) +
			"m " +
			Math.floor((((timeUntilEnd % 86_400_000) % 3_600_000) % 60_000) / 1_000) +
			"s ",
	);

	onMount(() => {
		if (localStorage.getItem("theme")) {
			theme = localStorage.getItem("theme")!;
		}
		if (localStorage.getItem("scale")) {
			scale = Number(localStorage.getItem("scale"))!;
		}
		if (localStorage.getItem("animations")) {
			animations = Boolean(localStorage.getItem("animations"))!;
		} else {
			if (window.matchMedia("(prefers-reduced-motion)").matches) {
				animations = false;
				reducedMotion = true;
			}
		}
		if (localStorage.getItem("bumpscosity")) {
			bumpscosityIndex = Number(localStorage.getItem("bumpscosity"));
		}
	});

	$effect(() => updateColorScheme(theme));
	$effect(() => updateScale(scale));
	$effect(() => updateAnimations(animations));
	$effect(() => updateBumpscosity(bumpscosityIndex));

	function updateColorScheme(theme: string) {
		let themeToSet = "";
		if (theme === "system") {
			themeToSet = window.matchMedia("(prefers-color-scheme:dark)").matches
				? "conflict"
				: "light";
		} else {
			themeToSet = theme;
		}

		localStorage.setItem("theme", theme);
		document.documentElement.setAttribute("data-theme", themeToSet);
	}

	function updateScale(scale: number) {
		let size = scale;
		document.documentElement.style.setProperty("--scale", String(size));
		localStorage.setItem("scale", String(scale));
	}

	function updateAnimations(active: boolean) {
		animations = active;
		document.documentElement.setAttribute("data-animations", String(active));
		localStorage.setItem("animations", String(active));
	}

	function updateBumpscosity(index: number) {
		bumpscosityIndex = index;
		localStorage.setItem("bumpscosity", String(index));
	}

	setInterval(() => (now = Date.now()), 500);
</script>

<header>
	<span>ACT Monthly 2025-04: Contested Territory</span>
	<button id="settings-button" onclick={() => dialog.showModal()}
		>Settings</button
	>
	<span id="ends-in"
		>{timeUntilEnd > 0
			? "Event ends in: " + timeUntilEndString
			: "Event is over!"}</span
	>
</header>

<dialog bind:this={dialog}>
	<h1>Settings</h1>

	<fieldset>
		<legend>Theme</legend>
		<p>
			How de{theme}ful!
		</p>
		<p>
			<label>
				<input type="radio" name="theme" value="light" bind:group={theme} />
				Light
			</label>
			<label>
				<input type="radio" name="theme" value="conflict" bind:group={theme} />
				Conflict
			</label>
			<label>
				<input type="radio" name="theme" value="system" bind:group={theme} />
				System
			</label>
		</p>
	</fieldset>

	<fieldset>
		<legend>Map Settings</legend>
		<span class="valign">
			<label for="map-scale">Scale</label>
			<input
				id="map-scale"
				type="range"
				name="scale"
				bind:value={scale}
				min="0.50"
				max="1.5"
				step="0.05"
			/>
			{scale.toFixed(2)}x
		</span>
	</fieldset>

	<fieldset>
		<legend>Other Settings</legend>
		<label>
			Animations
			<input type="checkbox" name="animations" bind:checked={animations} />
		</label>

		<div>
			<label class="valign">
				Bumpscosity
				<input
					type="range"
					min="0"
					max="6"
					step="1"
					bind:value={bumpscosityIndex}
				/>
				{bumpscosityValues[bumpscosityIndex]}
			</label>
		</div>
	</fieldset>

	<div>
		<button onclick={() => dialog.close()}>Close</button>
	</div>
</dialog>

{@render children()}

<style>
	p {
		margin: 0;
	}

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

	dialog > * + * {
		margin-top: 1rem;
	}

	#settings-button {
		height: auto;
		margin: -0.25rem;
		padding: 0.25rem 0.5rem;
		background: var(--bg-3);
		color: var(--fg-1);
		border: none;

		&:hover {
			background: var(--bg-1);
		}
	}

	input[type="range"] {
		margin: 0 0.5ch;
	}

	#ends-in {
		min-width: 26ch;
		text-align: right;
	}
</style>
