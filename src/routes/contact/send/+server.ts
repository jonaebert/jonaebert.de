import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { n8nContactUrl } from '#lib/server/env.js';

// Leitet das Kontaktformular serverseitig an n8n weiter, damit die Webhook-URL
// nicht im Browser auftaucht.
export const POST: RequestHandler = async ({ request, fetch }) => {
	const payload = await request.json().catch(() => null);
	if (!payload || typeof payload !== 'object') {
		return json({ error: 'Invalid request' }, { status: 400 });
	}

	const res = await fetch(n8nContactUrl(), {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload)
	});

	const body = await res.json().catch(() => ({}));
	return json(body, { status: res.status });
};
