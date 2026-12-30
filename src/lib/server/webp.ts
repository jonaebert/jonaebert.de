import sharp from 'sharp';
import { COVER_WIDTHS } from '#lib/util/cover.js';

// Erlaubte Breiten für verkleinerte Fassungen (Abruf mit ?w=…).
export const WIDTHS = COVER_WIDTHS;

// Wandelt Bilder aus dem CMS in WebP um. Grund: AVIF wird nicht überall angezeigt,
// z. B. nicht auf iPhones im Blockierungsmodus. WebP und SVG bleiben, wie sie sind.
const CONVERTIBLE = /\.(avif|png|jpe?g|gif|tiff?)$/i;

const MAX_SOURCE_BYTES = 50 * 1024 * 1024;
const FETCH_TIMEOUT_MS = 10 * 1000;
// So lange wartet ein Abruf höchstens auf die Umwandlung, danach kommt das Original.
const MAX_WAIT_MS = 15 * 1000;
const MAX_CACHE_BYTES = 100 * 1024 * 1024;
// Danach wird das Original neu geladen; umgewandelt wird nur, wenn es sich geändert hat.
const FRESH_MS = 5 * 60 * 1000;

export type WebpImage = { data: Uint8Array<ArrayBuffer>; etag: string };

type Entry = WebpImage & { sourceHash: string; freshUntil: number };

// Map behält die Einfügereihenfolge: vorne steht der am längsten ungenutzte Eintrag.
const cache = new Map<string, Entry>();
const pending = new Map<string, Promise<WebpImage | null>>();
let cacheBytes = 0;

// Laden und Umwandeln laufen nacheinander. So liegt immer nur ein Original im
// Arbeitsspeicher, auch wenn viele Bilder gleichzeitig abgerufen werden.
let queue: Promise<unknown> = Promise.resolve();

export const isConvertible = (pathname: string) => CONVERTIBLE.test(pathname);

function remove(key: string) {
	const old = cache.get(key);
	if (!old) return;
	cache.delete(key);
	cacheBytes -= old.data.byteLength;
}

function store(key: string, entry: Entry) {
	remove(key);
	cache.set(key, entry);
	cacheBytes += entry.data.byteLength;
	for (const oldest of cache.keys()) {
		if (cacheBytes <= MAX_CACHE_BYTES) break;
		remove(oldest);
	}
}

async function encode(source: Uint8Array, width?: number): Promise<Uint8Array<ArrayBuffer>> {
	const image = sharp(source, { animated: true });
	const { format } = await image.metadata();
	// PNG und GIF sind meist Grafiken mit Text, deshalb verlustfrei.
	const lossless = format === 'png' || format === 'gif';
	// Kleinere Fassung für schmale Bildschirme, Bilder werden nie vergrößert.
	const out = await image
		.autoOrient()
		.resize(width ? { width, withoutEnlargement: true } : {})
		.webp(lossless ? { lossless: true } : { quality: 82 })
		.toBuffer();
	return new Uint8Array(out);
}

// Bricht ab, sobald das Limit überschritten ist, auch ohne Content-Length.
async function readLimited(response: Response): Promise<Uint8Array<ArrayBuffer> | null> {
	const reader = response.body?.getReader();
	if (!reader || Number(response.headers.get('content-length')) > MAX_SOURCE_BYTES) {
		await reader?.cancel();
		return null;
	}

	const chunks: Uint8Array<ArrayBuffer>[] = [];
	let size = 0;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.byteLength;
		if (size > MAX_SOURCE_BYTES) {
			await reader.cancel();
			return null;
		}
		chunks.push(value);
	}
	return new Uint8Array(await new Blob(chunks).arrayBuffer());
}

async function load(key: string, target: URL, width?: number): Promise<WebpImage | null> {
	const upstream = await fetch(target, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
	if (!upstream.ok) await upstream.body?.cancel();
	const source = upstream.ok ? await readLimited(upstream) : null;
	if (!source) {
		remove(key);
		return null;
	}

	const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', source));
	const sourceHash = Array.from(digest, (b) => b.toString(16).padStart(2, '0')).join('');
	const freshUntil = Date.now() + FRESH_MS;

	const known = cache.get(key);
	if (known && known.sourceHash === sourceHash) {
		store(key, { ...known, freshUntil });
		return known;
	}

	const data = await encode(source, width).catch((e) => {
		// Das Original wurde ersetzt, die alte Fassung stimmt also nicht mehr. Ist nur das
		// CMS nicht erreichbar, schlägt schon fetch fehl und die alte Fassung bleibt.
		remove(key);
		throw e;
	});
	const entry = {
		data,
		etag: `"${sourceHash}-webp${width ? `-w${width}` : ''}"`,
		sourceHash,
		freshUntil
	};
	store(key, entry);
	return entry;
}

/** Liefert das Bild als WebP oder null, wenn das Original ausgeliefert werden soll. */
export async function getWebp(target: URL, width?: number): Promise<WebpImage | null> {
	// Ohne Query, sonst ließe sich der Cache mit beliebigen Parametern füllen. Die Breite
	// kommt nur aus einer festen Liste (siehe WIDTHS), es gibt also wenige Varianten.
	const source = new URL(target.pathname, target.origin);
	const key = width ? `${source.href}?w=${width}` : source.href;

	const hit = cache.get(key);
	if (hit) {
		cache.delete(key);
		cache.set(key, hit);
		if (hit.freshUntil > Date.now()) return hit;
	}

	let job = pending.get(key);
	if (!job) {
		job = queue
			.then(() => load(key, source, width))
			.catch((e) => {
				console.warn(`WebP-Umwandlung fehlgeschlagen: ${source.pathname}`, e);
				return null;
			})
			.finally(() => pending.delete(key));
		queue = job;
		pending.set(key, job);
	}
	// Abgelaufene Fassung sofort ausliefern, die Prüfung läuft im Hintergrund weiter.
	if (hit) return hit;

	let timer: ReturnType<typeof setTimeout> | undefined;
	const timeout = new Promise<null>((resolve) => {
		timer = setTimeout(() => resolve(null), MAX_WAIT_MS);
	});
	return Promise.race([job, timeout]).finally(() => clearTimeout(timer));
}
