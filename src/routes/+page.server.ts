import type { PageServerLoad } from './$types';
import { api } from '#lib/api/index.js';
import { getCopyright } from '#lib/util/copyright.js';

type Fetch = typeof globalThis.fetch;

// Reichert Einträge um das Copyright des Covers an (null, wenn kein Cover oder kein Copyright vorhanden).
async function withCopyright(source: any[], fetch: Fetch) {
	const copyrights = await Promise.all(
		source.map(async (item: any) => {
			if (item?.cover?.documentId) {
				try {
					return await getCopyright(item.cover.documentId, fetch);
				} catch (error) {}
			}
			return null;
		})
	);

	return source.map((item, index) => ({ ...item, copyright: copyrights[index] }));
}

async function loadEvents(client: any, fetch: Fetch) {
	const source: any[] = await client.get('/calendar/events/', { query: { limit: 8 } });
	return withCopyright(source, fetch);
}

async function loadPosts(client: any, fetch: Fetch) {
	const source: any[] = await client.get('/blog/posts/', {
		query: { limit: 8, categories: 'allgemein' }
	});
	return withCopyright(source, fetch);
}

// Bildnachweis des Portraits im Kopfbereich (wird in Strapi am Bild gepflegt, Zuordnung über den Dateinamen).
const PORTRAIT_FILE = 'Jona_Hoch_29e9ec7fc4';

async function loadPortraitCopyright(
	client: any
): Promise<{ label: string; url: string | null } | null> {
	try {
		const all: any[] = await client.get('/copyright/');
		const hit = all.find((c) => c?.media?.some((m: any) => m?.url?.includes(PORTRAIT_FILE)));
		return hit ? { label: hit.label, url: hit.url ?? null } : null;
	} catch {
		return null;
	}
}

export const load: PageServerLoad = async ({ fetch }) => {
	const client: any = api(fetch);

	// Beide Listen werden gestreamt (nicht awaited): Die Seite rendert sofort,
	// boneyard zeigt bis zur Ankunft der Daten Skeletons. Fehler führen zu leeren
	// Listen, statt die ganze Startseite abzubrechen.
	const events = loadEvents(client, fetch).catch((): any[] => []);
	const posts = loadPosts(client, fetch).catch((): any[] => []);

	const portraitCopyright = loadPortraitCopyright(client);

	return { posts, events, portraitCopyright };
};

// Läuft zur Laufzeit; die API-URL steht erst dann zur Verfügung.
export const prerender = false;
