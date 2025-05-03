<script lang="ts">
	import { page } from "$app/state";
</script>

<article>
	<h1>{page.status}: {page.error?.message}</h1>

	<div>
		<p>I'm uh… not sure how you ended up here. But this is the error page.</p>
		<p>
			This also just sometimes happens when you stay on the map for a long time.
			It's annoying, and I don't know why.
		</p>
		<p>
			If you think you shouldn't be here (either something's supposed to be
			here, or something somewhere really broke), please ping
			<span class="selectable">@12beesinatrenchcoat</span>.
		</p>
	</div>

	<p>
		Back to
		<a href="/contested-territory">the map</a>
	</p>
</article>

<!-- Empty dev for centering -->
<div></div>

<style>
	h1 {
		background: var(--red);
		color: white;
		clip-path: polygon(0 0, calc(100% - 1em) 0, 100% 100%, 0 100%);
		padding: 0 1.5em;
		margin: 0 -1.5em;
		max-width: 100vw;
	}
</style>
