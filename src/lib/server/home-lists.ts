// Beiträge und Termine für die Startseite, jeweils mit Copyright des Titelbilds.
// Die API kennt nur `limit` (kein Offset): Für weitere Einträge wird die Liste länger angefragt,
// das Copyright aber nur für die neuen Einträge (ab `skip`) nachgeladen.
import { api } from '#lib/api/index.js';
import type { CalendarEvent, Post } from '#lib/api/models.js';
import { getCopyright } from '#lib/util/copyright.js';

type Fetch = typeof globalThis.fetch;

export const MAX = 100;

const TTL = 60_000;
const TIMEOUT = 5_000;

// Fetch mit Zeitlimit: Eine hängende API darf die Seite nicht blockieren.
export function withTimeout(fetch: Fetch): Fetch {
	return (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(TIMEOUT) });
}

// Kurzer Zwischenspeicher je Schlüssel. Bei einem Fehler wird der letzte bekannte Stand
// ausgeliefert (auch wenn er älter als TTL ist); erst ohne Stand wird der Fehler weitergereicht.
const cache = new Map<string, { at: number; value: unknown }>();

async function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
	const hit = cache.get(key);
	if (hit && Date.now() - hit.at < TTL) return hit.value as T;
	try {
		const value = await load();
		cache.set(key, { at: Date.now(), value });
		return value;
	} catch (error) {
		if (hit) return hit.value as T;
		throw error;
	}
}

// Für die Seiten: liefert nie einen Fehler, sondern `failed: true` mit leerer Liste.
export async function settle<T>(
	load: () => Promise<T[]>
): Promise<{ items: T[]; failed: boolean }> {
	try {
		return { items: await load(), failed: false };
	} catch {
		return { items: [], failed: true };
	}
}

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

export function loadEvents(fetch: Fetch, limit: number, skip = 0) {
	return cached(`events:${limit}:${skip}`, async () => {
		const f = withTimeout(fetch);
		const source: CalendarEvent[] = await api(f).get('/calendar/events/', { query: { limit } });
		return withCopyright(source.slice(skip), f);
	});
}

export function loadPosts(fetch: Fetch, limit: number, skip = 0) {
	return cached(`posts:${limit}:${skip}`, async () => {
		const f = withTimeout(fetch);
		const source: Post[] = await api(f).get('/blog/posts/', {
			query: { limit, categories: 'allgemein' }
		});
		return withCopyright(source.slice(skip), f);
	});
}

// Beiträge einer Kategorie (z. B. Braunschweig 2035) samt Copyright.
export function loadCategoryPosts(fetch: Fetch, category: string, limit: number) {
	return cached(`cat:${category}:${limit}`, async () => {
		const f = withTimeout(fetch);
		const source: Post[] = await api(f).get('/blog/posts/', {
			query: { limit, categories: category }
		});
		return withCopyright(source, f);
	});
}
