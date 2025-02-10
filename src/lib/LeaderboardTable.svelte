<script>
	let {
		headers,
		columns = undefined,
		data,
		scoreHighlighting = false,
		minRows = 30,
	} = $props();

	if (!columns) {
		columns = headers.map((/** @type {string} */ a) => a.toLowerCase());
	}

	const additionalRows =
		data.length < minRows
			? Array.from(
					{ length: minRows - data.length },
					(_, i) => i + data.length,
				)
			: [];
	console.debug("additional rows", additionalRows);
</script>

<table>
	<thead>
		<tr>
			<th>#</th>
			{#each headers as header}
				<th>{header}</th>
			{/each}
		</tr>
	</thead>
	<tbody>
		{#each data as datum, i}
			<tr>
				<td>{i + 1}</td>
				{#each columns as column}
					<td
						class:pm={scoreHighlighting &&
							column === "score" &&
							datum[column].startsWith("10'00")}
						class:ex-plus={scoreHighlighting &&
							column === "score" &&
							datum[column].startsWith("09'9")}
						class:ex={scoreHighlighting &&
							column === "score" &&
							datum[column].startsWith("09'8")}
					>
						{datum[column]}
					</td>
				{/each}
			</tr>
		{/each}
		{#each additionalRows as row}
			<tr>
				<td>{row + 1}</td>
				<!-- Blank cell so Safari draws the borders -->
				{#each columns}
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
		border: 1px solid black;
	}

	tr {
		text-align: left;
		border-bottom: 1px dotted grey;
	}

	th,
	td {
		padding: 0.1rem 0.5ch;
	}

	.pm {
		color: cornflowerblue;
		font-weight: 700;
	}

	.ex-plus {
		color: blueviolet;
		font-weight: 600;
	}

	.ex {
		color: blueviolet;
	}
</style>
