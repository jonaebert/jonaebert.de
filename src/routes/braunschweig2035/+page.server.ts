import type { PageServerLoad } from './$types';
import { api } from '#lib/api/index.js';
import { getCopyright } from '#lib/util/copyright.js';

export const load: PageServerLoad = async ({ fetch }) => {
	const client = api(fetch);

	// Posts samt Copyright laden. Wird gestreamt (nicht awaited), damit die Seite
	// sofort rendert und boneyard bis zur Ankunft der Daten Skeletons zeigt.
	const posts = (async () => {
		const postsSource = await client.get('/blog/posts/', {
			query: { limit: 8, categories: 'braunschweig-2035' }
		});

		return Promise.all(
			postsSource.map(async (post) => {
				const copyright = post?.cover?.documentId
					? await getCopyright(post.cover.documentId, fetch).catch(() => null)
					: null;

				return { ...post, copyright };
			})
		);
	})().catch(() => []);

	return {
		posts
	};
};
