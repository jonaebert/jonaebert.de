import type { PageServerLoad } from './$types';
import { loadCategoryPosts, settle } from '#lib/server/home-lists.js';

export const load: PageServerLoad = async ({ fetch }) => {
	const posts = await settle(() => loadCategoryPosts(fetch, 'braunschweig-2035', 8));
	return { posts: posts.items, postsFailed: posts.failed };
};
