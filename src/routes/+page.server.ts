import type { PageServerLoad } from './$types';
import { api } from '#lib/api/index.js';
import type { CalendarEvent, Post } from '#lib/api/models.js';
import { loadPortraitCopyright } from '#lib/server/portrait.js';
import { getCopyright } from '#lib/util/copyright.js';

type Fetch = typeof globalThis.fetch;
type Client = ReturnType<typeof api>;

// Reichert Einträge um das Copyright des Covers an (null, wenn kein Cover oder kein Copyright vorhanden).
async function withCopyright<T extends { cover?: { documentId?: string | null } | null }>(
	source: T[],
	fetch: Fetch
) {
	const copyrights = await Promise.all(
		source.map(async (item) => {
			if (item?.cover?.documentId) {
				try {
					return await getCopyright(item.cover.documentId, fetch);
				} catch {
					// Copyright ist optional; ohne bleibt es null
				}
			}
			return null;
		})
	);

	return source.map((item, index) => ({ ...item, copyright: copyrights[index] }));
}

async function loadEvents(client: Client, fetch: Fetch) {
	const source: CalendarEvent[] = await client.get('/calendar/events/', { query: { limit: 100 } });
	return withCopyright(source, fetch);
}

async function loadPosts(client: Client, fetch: Fetch) {
	const source: Post[] = await client.get('/blog/posts/', {
		query: { limit: 100, categories: 'allgemein' }
	});
	return withCopyright(source, fetch);
}

export const load: PageServerLoad = async ({ fetch }) => {
	const client = api(fetch);

	// Beide Listen werden gestreamt (nicht awaited): Die Seite rendert sofort,
	// boneyard zeigt bis zur Ankunft der Daten Skeletons. Fehler führen zu leeren
	// Listen, statt die ganze Startseite abzubrechen.
	const events = loadEvents(client, fetch).catch(() => []);
	const posts = loadPosts(client, fetch).catch(() => []);

	const portraitCopyright = loadPortraitCopyright(client);

	return { posts, events, portraitCopyright };
};

// Läuft zur Laufzeit; die API-URL steht erst dann zur Verfügung.
export const prerender = false;
