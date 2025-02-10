import { base } from '$app/paths';

export const load = async ({ fetch }) => {
	const data = await fetch(base + "/data")
		.then(res => res.json());

	console.debug("fetched data", data);
	return data;
}
