import { name, pronouns, tagline } from '#lib/store.js';

/**
 * Einheitliches Format für Seitentitel:
 * - Startseite:  "Jona Ebert (they/them) – Grüne Politik vor Ort."
 * - Unterseiten: "<Seite> – Jona Ebert (they/them)"
 */
export function pageTitle(title?: string | null): string {
	const base = `${name} (${pronouns})`;
	return title ? `${title} – ${base}` : `${base} – ${tagline}`;
}

/** Titel der statischen Seiten (Pfad → Seitenname) */
export const routeTitles: Record<string, string> = {
	'/about': 'Über mich',
	'/contact': 'Kontakt',
	'/braunschweig2035': 'Braunschweig 2035',
	'/braunschweig2035/climate': 'Klimaneutrales Braunschweig – Braunschweig 2035',
	'/braunschweig2035/quartiere': 'Lebenswerte Quartiere – Braunschweig 2035',
	'/braunschweig2035/mobilitaet': 'Moderne Mobilität – Braunschweig 2035',
	'/legal/imprint': 'Impressum',
	'/legal/privacy': 'Datenschutzerklärung'
};
