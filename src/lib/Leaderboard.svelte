<script>
	let { headers, columns = undefined, data } = $props();

	if (!columns) {
		columns = headers.map((/** @type {string} */ a) => a.toLowerCase());
	}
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
					<td>{datum[column]}</td>
				{/each}
			</tr>
		{/each}
	</tbody>
</table>
