import type { api } from '#lib/api/index.js';

// Bildnachweis des Portraits im Kopfbereich (wird in Strapi am Bild gepflegt, Zuordnung über den Dateinamen).
export const PORTRAIT_FILE = 'Jona_Hoch_29e9ec7fc4';

export async function loadPortraitCopyright(
	client: ReturnType<typeof api>
): Promise<{ label: string; url: string | null } | null> {
	try {
		const all = await client.get('/copyright/');
		const hit = all.find((c) => c?.media?.some((m) => m?.url?.includes(PORTRAIT_FILE)));
		return hit ? { label: hit.label ?? '', url: hit.url ?? null } : null;
	} catch {
		return null;
	}
}
