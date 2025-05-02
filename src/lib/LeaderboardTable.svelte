<script>
	import formatScore from "$lib/formatScore";
	let { data, scoreHighlighting = false, minRows = 30 } = $props();

	const additionalRows =
		data.length < minRows
			? Array.from({ length: minRows - data.length }, (_, i) => i + data.length)
			: [];
</script>

<table>
	<thead>
		<tr>
			<th>#</th>
			<th style="max-width: 16ch;">Player</th>
			<th style="width: 10.5ch;">Score</th>
		</tr>
	</thead>
	<tbody>
		{#each data as datum, i}
			<tr>
				<td>{i + 1}</td>
				<td>{datum[0]}</td>
				<td
					class:pm={scoreHighlighting && datum[1] >= 10_000_000}
					class:ex-plus={scoreHighlighting &&
						datum[1] >= 9_900_000 &&
						datum[1] < 10_000_000}
					class:ex={scoreHighlighting &&
						datum[1] >= 9_800_000 &&
						datum[1] < 9_900_000}
					class="scores"
				>
					{formatScore(datum[1])}
				</td>
			</tr>
		{/each}

		{#each additionalRows as row}
			<tr>
				<td>{row + 1}</td>
				<!-- Add blank cells so Safari draws the borders -->
				<td></td>
				<td></td>
			</tr>
		{/each}
	</tbody>
</table>

<style>
	table {
		border-collapse: collapse;
		display: table;
		table-layout: auto;
		width: 100%;
	}

	thead {
		border: 1px solid var(--fg-1);
	}

	tr {
		text-align: left;
		border-bottom: 1px dotted grey;
	}

	th,
	td {
		padding: 0.1rem 0.5ch;
	}

	th:first-child,
	td:first-child {
		width: 2.6ch;
		text-align: right;
	}

	.pm {
		color: var(--blue);
		font-weight: 700;
	}

	.ex-plus {
		font-weight: 700;
	}

	.ex,
	.ex-plus {
		color: var(--purple);
	}
</style>
