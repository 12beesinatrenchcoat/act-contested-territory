<script lang="ts">
	import data_example from "$lib/data_example.json";
	const BASE_URL = "https://act.glasseater.moe/contested-territory/api/";
</script>

<article>
	<a href="/contested-territory">Back to map</a>
	<section>
		<h1>/api/</h1>
		<p>
			Hello! For some reason, this project has a bit of an API (not really).
			Here's the endpoints.
			<br />
			They're a lot of a mess.
		</p>

		<p>
			<b>Note</b>: This API was regularly updated while the event was live. This
			is no longer the case, and the cache times are now effectively infinite.
			<br />
			<b>Additional note</b>: This API was built on top of Google Sheets, and my
			weird desire to not use named properties in JSON for some reason. So it's
			really, really bad. Forgive me, I know better now. Probably.
		</p>

		<p>
			<b>Base URL:</b>
			<code class="selectable">{BASE_URL}</code> <br />
			All routes will be relative to this URL.
		</p>
	</section>

	<section>
		<h2>
			<span class="get">GET</span>
			<a href="./api/data">/data</a>
		</h2>
		<p>Cache time: 60 seconds.</p>
		<h3>Parameters</h3>
		<p>None.</p>
		<h3>Return value</h3>
		<p>Returns JSON in the form:</p>
		<ul>
			<li>
				<b>date</b> <code>string</code>
				- the date the data was fetched from the "database".
			</li>
			<li>
				<b>map</b> <code>array</code>
				- an array of the tiles of the map. should be a square.
				<ul>
					<li>
						<b>map[0]</b> <code>string</code>
						- the name of the tile.
					</li>
					<li>
						<b>map[1]</b> <code>string</code>
						- the image associated with the tile, if it exists. may be null.
					</li>
					<li>
						<b>map[2]</b> <code>number</code>
						- light's total score on the tile.
					</li>
					<li>
						<b>map[3]</b> <code>number</code>
						- conflict's total score on the tile.
					</li>
					<li>
						<b>map[4]</b> <code>number</code>
						- the difference between light and conflict's score. &gt0 if light is
						winning, &lt0 if conflict is winning.
					</li>
					<li>
						<b>map[5]</b> <code>string</code>
						- which team has control of the tile.
					</li>
				</ul>
			</li>
			<li>
				<b>totals</b> <code>[number, number, number]</code>
				- tiles controlled by team. totals[0] is light, totals[1] is conflict, totals[2]
				is neutral.
			</li>
			<li>
				<b>leaderboards</b>
				<code>{"{"}[songName: string]: [string, number][]{"}"}</code>
				- leaderboards for each tile. key is a tile name.
			</li>
		</ul>

		<h4>Example output</h4>
		<textarea rows="12">{JSON.stringify(data_example, null, 2)}</textarea>
	</section>

	<section>
		<h2><span class="get">GET</span><a href="./api/image">/image</a></h2>
		<p>Cache time: 300 seconds.</p>

		<h3>Parameters</h3>
		<p>None.</p>

		<h3>Return value</h3>
		<p>Returns an image showing the current state of the map.</p>
		<p>Image is 2160 x 2160 JPEG.</p>
	</section>
</article>

<style>
	h1 {
		margin: 0;
	}

	code {
		background: var(--bg-3);
	}

	section {
		background: var(--bg-2);
		padding: 1em;
	}

	section + section {
		margin-top: 2rem;
	}

	textarea {
		width: 100%;
		font-family: monospace;
	}

	.get {
		background: var(--green);
		padding: 0 0.5ch;
		margin-right: 0.5ch;
	}
</style>
