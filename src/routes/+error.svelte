<script lang="ts">
	import { page } from "$app/state";
</script>

<article>
	<h1>{page.status}: {page.error?.message}</h1>

	<div>
		<p>
			I'm uh… not sure how you ended up here. But this is the error page.
		</p>
		<p>
			If you think you shouldn't be here (either something's supposed to
			be here, or something somewhere really broke), please ping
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
		padding: 0 1.5em;
		margin: 0 -1.5em;
		max-width: 100vw;
	}
</style>
