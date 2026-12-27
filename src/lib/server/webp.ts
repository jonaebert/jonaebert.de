import sharp from 'sharp';

// Wandelt Bilder aus dem CMS in WebP um. Grund: AVIF wird nicht überall angezeigt,
// z. B. nicht auf iPhones im Blockierungsmodus. WebP und SVG bleiben, wie sie sind.
const CONVERTIBLE = /\.(avif|png|jpe?g|gif|tiff?)$/i;

const MAX_SOURCE_BYTES = 50 * 1024 * 1024;
const MAX_CACHE_BYTES = 100 * 1024 * 1024;
// Danach wird das Original neu geladen; umgewandelt wird nur, wenn es sich geändert hat.
const FRESH_MS = 5 * 60 * 1000;

export type WebpImage = { data: Uint8Array<ArrayBuffer>; etag: string };

type Entry = WebpImage & { sourceHash: string; freshUntil: number };

// Map behält die Einfügereihenfolge: vorne steht der am längsten ungenutzte Eintrag.
const cache = new Map<string, Entry>();
const pending = new Map<string, Promise<WebpImage | null>>();
let cacheBytes = 0;

// Umwandlungen nacheinander, damit viele gleichzeitige Abrufe den Server nicht auslasten.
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

async function encode(source: Uint8Array): Promise<Uint8Array<ArrayBuffer>> {
	const image = sharp(source, { animated: true });
	const { format } = await image.metadata();
	// PNG und GIF sind meist Grafiken mit Text, deshalb verlustfrei.
	const lossless = format === 'png' || format === 'gif';
	const out = await image
		.autoOrient()
		.webp(lossless ? { lossless: true } : { quality: 82 })
		.toBuffer();
	return new Uint8Array(out);
}

async function load(key: string, target: URL): Promise<WebpImage | null> {
	const upstream = await fetch(target);
	if (!upstream.ok || Number(upstream.headers.get('content-length')) > MAX_SOURCE_BYTES) {
		await upstream.body?.cancel();
		remove(key);
		return null;
	}

	const source = new Uint8Array(await upstream.arrayBuffer());
	const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', source));
	const sourceHash = Array.from(digest, (b) => b.toString(16).padStart(2, '0')).join('');
	const freshUntil = Date.now() + FRESH_MS;

	const known = cache.get(key);
	if (known && known.sourceHash === sourceHash) {
		store(key, { ...known, freshUntil });
		return known;
	}

	const job = queue.then(() => encode(source));
	queue = job.catch(() => undefined);
	const entry = { data: await job, etag: `"${sourceHash}-webp"`, sourceHash, freshUntil };
	store(key, entry);
	return entry;
}

/** Liefert das Bild als WebP oder null, wenn das Original ausgeliefert werden soll. */
export async function getWebp(target: URL): Promise<WebpImage | null> {
	// Ohne Query, sonst ließe sich der Cache mit beliebigen Parametern füllen.
	const source = new URL(target.pathname, target.origin);
	const key = source.href;

	const hit = cache.get(key);
	if (hit && hit.freshUntil > Date.now()) {
		cache.delete(key);
		cache.set(key, hit);
		return hit;
	}

	let job = pending.get(key);
	if (!job) {
		job = load(key, source)
			.catch((e) => {
				console.warn(`WebP-Umwandlung fehlgeschlagen: ${source.pathname}`, e);
				return null;
			})
			.finally(() => pending.delete(key));
		pending.set(key, job);
	}
	return job;
}
