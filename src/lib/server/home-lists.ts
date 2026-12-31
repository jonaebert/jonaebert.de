// Beiträge und Termine für die Startseite, jeweils mit Copyright des Titelbilds.
// Die API kennt nur `limit` (kein Offset): Für weitere Einträge wird die Liste länger angefragt,
// das Copyright aber nur für die neuen Einträge (ab `skip`) nachgeladen.
import { api } from '#lib/api/index.js';
import type { CalendarEvent, Post } from '#lib/api/models.js';
import { getCopyright } from '#lib/util/copyright.js';

type Fetch = typeof globalThis.fetch;

export const MAX = 100;

// Reichert Einträge um das Copyright des Covers an (null, wenn kein Cover oder kein Copyright vorhanden).
export async function withCopyright<T extends { cover?: { documentId?: string | null } | null }>(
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

export async function loadEvents(fetch: Fetch, limit: number, skip = 0) {
	const source: CalendarEvent[] = await api(fetch).get('/calendar/events/', { query: { limit } });
	return withCopyright(source.slice(skip), fetch);
}

export async function loadPosts(fetch: Fetch, limit: number, skip = 0) {
	const source: Post[] = await api(fetch).get('/blog/posts/', {
		query: { limit, categories: 'allgemein' }
	});
	return withCopyright(source.slice(skip), fetch);
}
