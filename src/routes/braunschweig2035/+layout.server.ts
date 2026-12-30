import type { LayoutServerLoad } from './$types';
import { api } from '#lib/api/index.js';
import { loadPortraitCopyright } from '#lib/server/portrait.js';

// Bildnachweis des Portraits im Kopfbereich aller Braunschweig-2035-Seiten (gestreamt, blockiert nichts).
export const load: LayoutServerLoad = async ({ fetch }) => {
	const client: any = api(fetch);
	return { portraitCopyright: loadPortraitCopyright(client) };
};
