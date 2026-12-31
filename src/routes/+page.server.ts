import type { PageServerLoad } from './$types';
import { api } from '#lib/api/index.js';
import { loadPortraitCopyright } from '#lib/server/portrait.js';
import { loadEvents, loadPosts, settle, withTimeout } from '#lib/server/home-lists.js';
import { INITIAL } from '#lib/util/more.js';

export const load: PageServerLoad = async ({ fetch }) => {
	// Listen werden auf dem Server fertig geladen (kurz zwischengespeichert, mit Zeitlimit).
	// Fällt die API aus, lädt die Seite trotzdem; die Listen zeigen dann einen Hinweis.
	const [events, posts] = await Promise.all([
		settle(() => loadEvents(fetch, INITIAL)),
		settle(() => loadPosts(fetch, INITIAL))
	]);

	const portraitCopyright = loadPortraitCopyright(api(withTimeout(fetch)));

	return {
		posts: posts.items,
		postsFailed: posts.failed,
		events: events.items,
		eventsFailed: events.failed,
		portraitCopyright
	};
};

// Läuft zur Laufzeit; die API-URL steht erst dann zur Verfügung.
export const prerender = false;
