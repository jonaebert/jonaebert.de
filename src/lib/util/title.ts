import { name, pronouns } from '#lib/store.js';

/** Zusatz im Titel der Startseite (mit Ortsangabe für die Suche; die Kopfzeile bleibt "Grüne Politik vor Ort.") */
const homeSubtitle = 'Grüne Politik in Braunschweig';

/**
 * Einheitliches Format für Seitentitel:
 * - Startseite:  "Jona Ebert (they/them) – Grüne Politik in Braunschweig"
 * - Unterseiten: "<Seite> – Jona Ebert (they/them)"
 */
export function pageTitle(title?: string | null): string {
	const base = `${name} (${pronouns})`;
	return title ? `${title} – ${base}` : `${base} – ${homeSubtitle}`;
}

/** Titel der statischen Seiten (Pfad → Seitenname) */
export const routeTitles: Record<string, string> = {
	'/about': 'Über mich',
	'/contact': 'Kontakt',
	'/braunschweig2035': 'Braunschweig 2035: Grüne Ideen für die Stadt',
	'/braunschweig2035/climate': 'Klimaneutrales Braunschweig – Braunschweig 2035',
	'/braunschweig2035/quartiere': 'Lebenswerte Quartiere – Braunschweig 2035',
	'/braunschweig2035/mobilitaet': 'Moderne Mobilität – Braunschweig 2035',
	'/transparenz': 'Transparenz',
	'/legal/imprint': 'Impressum',
	'/legal/privacy': 'Datenschutzerklärung',
	'/legal/accessibility': 'Erklärung zur Barrierefreiheit'
};

/** Standard-Beschreibung für Suchmaschinen und Vorschauen */
export const defaultDescription = 'Jona Ebert (they/them): Grüne Politik vor Ort in Braunschweig.';

/** Beschreibungen der statischen Seiten (Pfad → Text, je Seite eigener Wortlaut) */
export const routeDescriptions: Record<string, string> = {
	'/': 'Jona Ebert (they/them), Rat und Stadtbezirksrat in Braunschweig: aktuelle Beiträge, Termine und die eigenen Stadtbezirke. Grüne Politik vor Ort.',
	'/about':
		'Über Jona Ebert (they/them): Ämter, Werdegang und Schwerpunkte in der Braunschweiger Kommunalpolitik.',
	'/contact':
		'Kontakt zu Jona Ebert (they/them): Nachricht an Rat und Stadtbezirksrat in Braunschweig.',
	'/braunschweig2035':
		'Wie wird Braunschweig bis 2035 klimaneutral und lebenswert? Grüne Ideen von Jona Ebert (they/them) für Klima, Quartiere und Mobilität.',
	'/braunschweig2035/climate':
		'Klimaneutrales Braunschweig: Ziele und Vorschläge für Braunschweig 2035.',
	'/braunschweig2035/quartiere':
		'Lebenswerte Quartiere in Braunschweig: Vorschläge für Braunschweig 2035.',
	'/braunschweig2035/mobilitaet':
		'Moderne Mobilität in Braunschweig: Vorschläge für Braunschweig 2035.',
	'/transparenz':
		'Transparenz: Mandate, Funktionen und Gremien von Jona Ebert (they/them) sowie Angaben zum Betrieb dieser Webseite.',
	'/legal/imprint': 'Impressum von jonaebert.de.',
	'/legal/privacy': 'Datenschutzerklärung von jonaebert.de.',
	'/legal/accessibility':
		'Erklärung zur Barrierefreiheit von jonaebert.de: was geprüft wurde, was fehlt und wie du eine Barriere meldest.'
};

/** Seiten, die ihre Canonical-Adresse selbst setzen */
export const ownCanonical = new Set(['/contact', '/legal/imprint', '/legal/privacy']);
