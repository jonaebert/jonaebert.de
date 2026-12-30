import { defaultDescription } from '#lib/util/title.js';

const MAX_LENGTH = 155;

/** Text auf Suchergebnis-Länge kürzen, am Wortende und mit "…". */
function shorten(text: string, max = MAX_LENGTH): string {
	const clean = text.replace(/\s+/g, ' ').trim();
	if (clean.length <= max) return clean;
	const cut = clean.slice(0, max - 1);
	const lastSpace = cut.lastIndexOf(' ');
	const base = lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut;
	return `${base.replace(/[\s,.;:–-]+$/, '')}…`;
}

/** Klartext aus einem Rich-Text-Knoten (Strapi-Blocks) einsammeln. */
function nodeText(node: unknown): string {
	if (!node || typeof node !== 'object') return '';
	const n = node as { text?: unknown; children?: unknown };
	if (typeof n.text === 'string') return n.text;
	return Array.isArray(n.children) ? n.children.map(nodeText).join('') : '';
}

/** Einfaches Entfernen von HTML-Tags für die Meta-Beschreibung (nur Text, wird nicht als HTML ausgegeben). */
function stripHtml(html: string): string {
	return html
		.replace(/<[^>]*>/g, ' ')
		.replace(/&nbsp;/g, ' ')
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'");
}

type PostLike = {
	description?: string | null;
	blocks?: Array<Record<string, unknown>> | null;
};

/** Beschreibung eines Beitrags: Feld "description", sonst der Anfang des ersten Textblocks. */
export function postDescription(post: PostLike | null | undefined): string {
	const own = post?.description?.trim();
	if (own) return shorten(own);

	for (const block of post?.blocks ?? []) {
		if (block.__component !== 'shared.text' || !Array.isArray(block.body)) continue;
		const text = block.body.map(nodeText).filter(Boolean).join(' ');
		if (text.trim()) return shorten(text);
	}
	return defaultDescription;
}

type EventLike = {
	subject?: string | null;
	description?: string | null;
	location?: string | null;
	start?: string | null;
	datetype?: string | null;
};

const dateFormat = new Intl.DateTimeFormat('de-DE', {
	timeZone: 'Europe/Berlin',
	weekday: 'long',
	day: 'numeric',
	month: 'long',
	year: 'numeric'
});
const timeFormat = new Intl.DateTimeFormat('de-DE', {
	timeZone: 'Europe/Berlin',
	hour: '2-digit',
	minute: '2-digit'
});

/**
 * Beschreibung eines Termins: zuerst Datum, Uhrzeit (nicht bei ganztägigen Terminen) und Ort,
 * danach, soweit Platz ist, der eigene Text.
 */
export function eventDescription(event: EventLike | null | undefined): string {
	const when = event?.start ? new Date(event.start) : null;
	const parts: string[] = [];
	if (when && !Number.isNaN(when.getTime())) {
		parts.push(
			event?.datetype === 'date'
				? dateFormat.format(when)
				: `${dateFormat.format(when)}, ${timeFormat.format(when)} Uhr`
		);
	}
	const place = event?.location?.trim();
	if (place) parts.push(place);
	const facts = parts.length ? `Termin am ${parts.join(', ')}.` : '';

	const own = stripHtml(event?.description ?? '')
		.replace(/\s+/g, ' ')
		.trim();
	const ownSentence = own && /[.!?]$/.test(own) ? own : own && `${own}.`;

	// Die Fakten bleiben immer vollständig, der Rest füllt den verbleibenden Platz.
	let text = facts;
	for (const extra of [ownSentence, 'Mit Jona Ebert (they/them).']) {
		if (!extra) continue;
		const room = MAX_LENGTH - (text ? text.length + 1 : 0);
		if (extra.length <= room) text = text ? `${text} ${extra}` : extra;
		else if (extra === ownSentence && room > 40) text = `${text} ${shorten(extra, room)}`.trim();
	}
	return text ? shorten(text) : defaultDescription;
}
