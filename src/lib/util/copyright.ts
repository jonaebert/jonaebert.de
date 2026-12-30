import { api } from '#lib/api/index.js';
import type { CopyrightEntry } from '#lib/api/models.js';

export async function getCopyright(
	image_id: string,
	fetchFn: typeof fetch = fetch
): Promise<CopyrightEntry | null> {
	const client = api(fetchFn);

	const response = await client.get('/copyright/{image_id}', {
		params: { image_id: image_id }
	});

	return response || null;
}
