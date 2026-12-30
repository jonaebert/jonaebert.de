import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { n8nContactUrl } from '#lib/server/env.js';
import { CONTACT_LIMITS } from '#lib/util/contact.js';

const EMAIL = /^[^\s@<>"(),:;]+@[^\s@<>"(),:;]+\.[^\s@<>"(),:;]+$/;
// Cloudflare: Turnstile-Tokens sind höchstens 2048 Zeichen lang.
const TOKEN_MAX = 2048;

// Einzeiliges Textfeld: getrimmt, ohne Steuerzeichen, begrenzte Länge. null = ungültig.
function line(value: unknown, max: number): string | null {
	if (typeof value !== 'string') return null;
	const v = value.trim();
	return v.length <= max && !/\p{Cc}/u.test(v) ? v : null;
}

// Prüft die Eingaben und übernimmt nur die bekannten Felder. null = ungültig.
function parsePayload(data: Record<string, unknown> | null | undefined) {
	const barrier = data?.barrier === 'true';
	const name = line(data?.name, CONTACT_LIMITS.name);
	const pronouns = line(data?.pronouns ?? '', CONTACT_LIMITS.pronouns);
	const email = line(data?.email, CONTACT_LIMITS.email);
	const turnstileToken = line(data?.turnstileToken, TOKEN_MAX);
	// Zeilenumbrüche wie im Browser als ein Zeichen zählen (maxlength)
	const message =
		typeof data?.message === 'string' ? data.message.replace(/\r\n?/g, '\n').trim() : '';
	const messageMax = barrier ? CONTACT_LIMITS.messageBarrier : CONTACT_LIMITS.message;

	if (data?.privacy !== 'true' || !name || pronouns === null || !turnstileToken) return null;
	if (!email || !EMAIL.test(email)) return null;
	if (!message || message.length > messageMax) return null;

	return {
		privacy: 'true',
		barrier: barrier ? 'true' : 'false',
		name,
		pronouns,
		email,
		message,
		turnstileToken
	};
}

// Leitet das Kontaktformular serverseitig an n8n weiter, damit die Webhook-URL
// nicht im Browser auftaucht. Das Turnstile-Token prüft der n8n-Workflow bei
// Cloudflare. Hier nicht zusätzlich prüfen: Ein Token ist nur einmal einlösbar.
export const POST: RequestHandler = async ({ request, fetch }) => {
	const payload = parsePayload(await request.json().catch(() => null));
	if (!payload) return json({ error: 'Invalid request' }, { status: 400 });

	let res: Response;
	try {
		res = await fetch(n8nContactUrl(), {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(payload)
		});
	} catch (err) {
		console.error('Contact webhook unreachable:', err);
		return json({ error: 'Message could not be sent' }, { status: 502 });
	}

	// Ungelesene Antwort verwerfen, damit die Verbindung wieder frei wird.
	await res.body?.cancel().catch(() => {});

	// Antworten von n8n nicht durchreichen, sie können interne Fehlerdetails enthalten.
	if (res.ok) return json({ message: 'OK' });
	if (res.status === 403) return json({ error: 'Verification failed' }, { status: 403 });

	console.error('Contact webhook failed with status', res.status);
	return json({ error: 'Message could not be sent' }, { status: 502 });
};
