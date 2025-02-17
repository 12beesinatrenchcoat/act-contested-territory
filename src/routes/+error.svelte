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

<style>
	h1 {
		background: var(--red);
		position: absolute;
		top: 1.5rem;
		left: 0;
		right: 0;
		padding-left: 1.5rem;
	}

	/* This is disgusting, but it's fine. */
	article > div {
		margin-top: 4.5rem;
	}

	.selectable {
		user-select: all;
		background: var(--bg-2);
	}
</style>
