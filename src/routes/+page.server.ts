import type { PageServerLoad } from './$types';
import { api } from '#lib/api/index.js';
import { loadPortraitCopyright } from '#lib/server/portrait.js';
import { loadEvents, loadPosts } from '#lib/server/home-lists.js';
import { INITIAL } from '#lib/util/more.js';

export const load: PageServerLoad = async ({ fetch }) => {
	// Beide Listen werden gestreamt (nicht awaited): Die Seite rendert sofort,
	// boneyard zeigt bis zur Ankunft der Daten Skeletons. Fehler führen zu leeren
	// Listen, statt die ganze Startseite abzubrechen.
	const events = loadEvents(fetch, INITIAL).catch(() => []);
	const posts = loadPosts(fetch, INITIAL).catch(() => []);

	const portraitCopyright = loadPortraitCopyright(api(fetch));

	return { posts, events, portraitCopyright };
};

// Läuft zur Laufzeit; die API-URL steht erst dann zur Verfügung.
export const prerender = false;
