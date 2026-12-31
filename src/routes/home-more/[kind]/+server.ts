import { error, json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { MAX, loadEvents, loadPosts } from '#lib/server/home-lists.js';
import { PAGE } from '#lib/util/more.js';

// Weitere Beiträge oder Termine für „Weitere … anzeigen“ auf der Startseite.
// `limit` = wie viele Einträge insgesamt, `skip` = wie viele davon der Client schon hat.
export const GET: RequestHandler = async ({ params, url, fetch, setHeaders }) => {
	if (params.kind !== 'posts' && params.kind !== 'events') error(404, 'Nicht gefunden');
	const skip = Math.min(MAX, Math.max(0, Math.trunc(Number(url.searchParams.get('skip'))) || 0));
	// Pro Anfrage höchstens eine Seite plus einer zum Erkennen, ob es mehr gibt (begrenzt den Aufwand)
	const limit = Math.min(
		MAX,
		skip + PAGE + 2,
		Math.max(1, Math.trunc(Number(url.searchParams.get('limit'))) || 0)
	);
	try {
		const items =
			params.kind === 'posts'
				? await loadPosts(fetch, limit, skip)
				: await loadEvents(fetch, limit, skip);
		setHeaders({ 'cache-control': 'public, max-age=30' });
		// Am Ende, wenn weniger kamen als verlangt oder die Obergrenze erreicht ist
		return json({ items, exhausted: items.length + skip < limit || limit >= MAX });
	} catch {
		error(502, 'Die Liste konnte nicht geladen werden');
	}
};
