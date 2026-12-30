import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { cmsBaseUrl } from '#lib/server/env.js';
import { getWebp, isConvertible, WIDTHS } from '#lib/server/webp.js';

// Reverse-Proxy für Medien aus dem CMS (nur /uploads/). So bleibt die CMS-URL
// im Browser unsichtbar und muss nicht ins Image/Bundle eingebaut werden.
const PASS_REQUEST = ['range', 'if-none-match', 'if-modified-since', 'accept'];
const PASS_RESPONSE = [
	'content-type',
	'content-length',
	'content-range',
	'accept-ranges',
	'etag',
	'last-modified',
	'cache-control'
];

// Uploads laufen über den Proxy unter der Domain der Website. Direkt aufgerufene
// HTML- oder SVG-Dateien dürfen dort keine Skripte ausführen und keine Formulare senden.
const UPLOAD_CSP =
	"default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; media-src 'self'; font-src 'self' data:; sandbox";

export const GET: RequestHandler = async ({ params, request, url }) => {
	const path = params.path;
	if (!path.startsWith('uploads/') || path.split('/').includes('..')) {
		error(404, 'Not found');
	}

	// Kanonischen Ziel-Pfad prüfen: doppelt kodierte Segmente (z. B. %252e%252e)
	// würden sonst beim Parsen der URL zu ".." aufgelöst.
	const base = new URL(`${cmsBaseUrl()}/`);
	const target = new URL(path + url.search, base);
	if (target.origin !== base.origin || !target.pathname.startsWith(`${base.pathname}uploads/`)) {
		error(404, 'Not found');
	}

	// Bilder als WebP ausliefern. Klappt das nicht, geht es unten mit dem Original weiter.
	if (isConvertible(target.pathname)) {
		// Verkleinerte Fassung nur für erlaubte Breiten, alles andere liefert die volle Größe.
		const w = Number(url.searchParams.get('w'));
		const image = await getWebp(target, WIDTHS.includes(w) ? w : undefined);
		if (image) {
			const headers = {
				'content-type': 'image/webp',
				'cache-control': 'public, max-age=3600',
				etag: image.etag,
				'x-content-type-options': 'nosniff',
				'content-security-policy': UPLOAD_CSP
			};
			// Proxys wie Cloudflare können aus dem ETag einen schwachen machen (W/"...").
			const known = request.headers.get('if-none-match');
			if (known?.trim() === '*' || known?.includes(image.etag)) {
				return new Response(null, { status: 304, headers });
			}
			return new Response(image.data, {
				headers: { ...headers, 'content-length': String(image.data.byteLength) }
			});
		}
	}

	const headers = new Headers();
	for (const h of PASS_REQUEST) {
		const v = request.headers.get(h);
		if (v) headers.set(h, v);
	}

	const upstream = await fetch(target, { headers });

	const out = new Headers();
	for (const h of PASS_RESPONSE) {
		const v = upstream.headers.get(h);
		if (v) out.set(h, v);
	}
	// fetch dekodiert komprimierte Antworten; die Länge der kodierten Fassung passt dann nicht mehr.
	if (upstream.headers.has('content-encoding')) out.delete('content-length');
	// Standard-Cache nur für erfolgreiche Antworten, Fehler nie zwischenspeichern.
	if (!out.has('cache-control')) {
		out.set('cache-control', upstream.ok ? 'public, max-age=3600' : 'no-store');
	}
	// Original statt WebP nur kurz zwischenspeichern, beim nächsten Abruf klappt es meist.
	if (upstream.ok && isConvertible(target.pathname)) out.set('cache-control', 'public, max-age=60');

	out.set('x-content-type-options', 'nosniff');
	// PDFs ausgenommen: Browser zeigen sie in einer Sandbox nicht an, und Skripte darin
	// haben keinen Zugriff auf die Website.
	const mime = (out.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
	// 304-Antworten kommen oft ohne Content-Type, dann entscheidet die Dateiendung.
	const isPdf = mime ? mime === 'application/pdf' : target.pathname.toLowerCase().endsWith('.pdf');
	if (!isPdf) out.set('content-security-policy', UPLOAD_CSP);

	return new Response(upstream.body, { status: upstream.status, headers: out });
};
