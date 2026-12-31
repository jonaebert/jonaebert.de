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

// Die API kennt keinen Offset. Darum wird je Liste einmal die volle Liste (höchstens MAX Einträge)
// geholt und zwischengespeichert; alle Ausschnitte stammen so aus demselben Stand, und es gibt nur
// wenige Zwischenspeicher-Einträge (einer je Liste). Nur das Copyright kommt je Ausschnitt dazu.
export function loadEvents(fetch: Fetch, limit: number, skip = 0) {
	return cached('events', async () => {
		const source: CalendarEvent[] = await api(withTimeout(fetch)).get('/calendar/events/', {
			query: { limit: MAX }
		});
		return source;
	}).then((source) => withCopyright(source.slice(skip, limit), withTimeout(fetch)));
}

export function loadPosts(fetch: Fetch, limit: number, skip = 0) {
	return cached('posts:allgemein', async () => {
		const source: Post[] = await api(withTimeout(fetch)).get('/blog/posts/', {
			query: { limit: MAX, categories: 'allgemein' }
		});
		return source;
	}).then((source) => withCopyright(source.slice(skip, limit), withTimeout(fetch)));
}

// Beiträge einer Kategorie (z. B. Braunschweig 2035) samt Copyright.
export function loadCategoryPosts(fetch: Fetch, category: string, limit: number) {
	return cached(`posts:${category}`, async () => {
		const source: Post[] = await api(withTimeout(fetch)).get('/blog/posts/', {
			query: { limit: MAX, categories: category }
		});
		return source;
	}).then((source) => withCopyright(source.slice(0, limit), withTimeout(fetch)));
}
