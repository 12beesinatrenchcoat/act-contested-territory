<script lang="ts">
	import { page } from "$app/state";
	import { onMount } from "svelte";

	let fake = false;

	onMount(() => {
		let errors = Number(window.localStorage.getItem("errors") ?? 0);
		errors++;

		window.localStorage.setItem("errors", String(errors));

		if (errors > 25) {
			fake = true;

			for (let i = 0; i < errors; i++) {
				console.error(
					"%c" + "There is nothing here." + " ".repeat(i),
					"color: red",
				);
			}
		} else {
			console.error(errors);
		}
	});
</script>

<article>
	<h1 class:fake>{page.status}: {page.error?.message}</h1>

	<div class:fake>
		<p>
			I'm uh… not sure how you ended up here. But this is the error page.
		</p>
		<p>
			If you think you shouldn't be here (either something's supposed to
			be here, or something somewhere really broke), please ping
			<span class="selectable">@12beesinatrenchcoat</span>.
		</p>
	</div>

	{#if fake}
		<p>
			Yes, this is what the 404 page looks like.
			<span class="uhoh">You can stop poking around now.</span>
		</p>
	{/if}

	<p>
		Back to
		<a href="/contested-territory">the map</a>
	</p>
</article>

<style>
	h1 {
		background: var(--red);
		position: absolute;
		top: 1.5rem;
		left: 0;
		right: 0;
		padding-left: 1.5rem;
	}

	.fake {
		filter: brightness(0.6);
	}

	/* This is disgusting, but it's fine. */
	article > div {
		margin-top: 4.5rem;
	}

	.selectable {
		user-select: all;
		background: var(--bg-2);
	}

	.uhoh {
		color: var(--red);
		font-weight: bold;
	}
</style>
