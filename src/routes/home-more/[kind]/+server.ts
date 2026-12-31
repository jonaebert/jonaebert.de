import { error, json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { MAX, loadEvents, loadPosts } from '#lib/server/home-lists.js';

// Weitere Beiträge oder Termine für „Weitere … anzeigen“ auf der Startseite.
// `limit` = wie viele Einträge insgesamt, `skip` = wie viele davon der Client schon hat.
export const GET: RequestHandler = async ({ params, url, fetch }) => {
	if (params.kind !== 'posts' && params.kind !== 'events') error(404, 'Nicht gefunden');
	const limit = Math.min(MAX, Math.max(1, Number(url.searchParams.get('limit')) || 0));
	const skip = Math.min(limit, Math.max(0, Number(url.searchParams.get('skip')) || 0));
	try {
		const items =
			params.kind === 'posts'
				? await loadPosts(fetch, limit, skip)
				: await loadEvents(fetch, limit, skip);
		return json({ items, exhausted: items.length + skip < limit });
	} catch {
		error(502, 'Die Liste konnte nicht geladen werden');
	}
};
