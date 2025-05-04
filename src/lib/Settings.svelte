<!-- Used in the main layout, just wanted to split it off -->
<script lang="ts">
	import Dialog from "./Dialog.svelte";
	import { onMount } from "svelte";

	let dialogInstance: Dialog;

	let theme = $state("system");
	let scale = $state(1);
	let animations = $state(true);

	let bumpscosityIndex = $state(0);
	const bumpscosityValues = [0, 1, 12, 50, 76, 100, 1000];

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
			animations = !window.matchMedia("(prefers-reduced-motion)").matches;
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

	export function showModal() {
		dialogInstance.showModal();
	}
</script>

<Dialog bind:this={dialogInstance}>
	<h1>Settings</h1>

	<fieldset>
		<legend>Theme</legend>
		<p>
			How de{theme}ful!
		</p>
		<span>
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
		</span>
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
			<span>
				{scale.toFixed(2)}x
			</span>
		</span>
	</fieldset>

	<fieldset>
		<legend>Other Settings</legend>
		<label>
			Animations
			<input type="checkbox" name="animations" bind:checked={animations} />
			<span>
				{animations ? "Enabled" : "Disabled"}
			</span>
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
				<span>
					{bumpscosityValues[bumpscosityIndex]}
				</span>
			</label>
		</div>
	</fieldset>
</Dialog>

<style>
	p {
		margin: 0;
	}

	label {
		margin: 0.25em 0;
	}

	span > label:first-child > input[type="radio"] {
		margin-left: 0;
	}

	fieldset + fieldset {
		margin-top: 1em;
	}
</style>
