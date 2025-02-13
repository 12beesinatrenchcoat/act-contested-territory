<script>
	import formatScore from "$lib/formatScore";
	let { data, scoreHighlighting = false, minRows = 30 } = $props();

	const additionalRows =
		data.length < minRows
			? Array.from(
					{ length: minRows - data.length },
					(_, i) => i + data.length,
				)
			: [];
</script>

<table>
	<thead>
		<tr>
			<th>#</th>
			<th>Player</th>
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
				<!-- Blank cell so Safari draws the borders -->
				{#each [1, 2]}
					<td></td>
				{/each}
			</tr>
		{/each}
	</tbody>
</table>

<style>
	table {
		border-collapse: collapse;
		margin-right: 0.5rem;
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
		color: dodgerblue;
		font-weight: 700;
	}

	.ex-plus {
		color: blueviolet;
		font-weight: 700;
	}

	.ex {
		color: blueviolet;
	}
</style>
