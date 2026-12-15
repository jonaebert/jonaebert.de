import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { cmsBaseUrl } from '#lib/server/env.js';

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

	return new Response(upstream.body, { status: upstream.status, headers: out });
};
