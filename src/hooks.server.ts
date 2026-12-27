import type { Handle } from '@sveltejs/kit/hooks';

// Sicherheits-Header für alle Antworten der App. Die Content-Security-Policy
// der Seiten steht in vite.config.ts, die für Uploads in src/routes/cms.
const SECURITY_HEADERS = {
	'x-content-type-options': 'nosniff',
	// Für ältere Browser, neuere nutzen frame-ancestors aus der CSP
	'x-frame-options': 'DENY',
	'referrer-policy': 'strict-origin-when-cross-origin',
	// Bewusst ohne includeSubDomains: Die Subdomains sind eigene Dienste.
	'strict-transport-security': 'max-age=31536000'
};

export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);
	for (const [name, value] of Object.entries(SECURITY_HEADERS)) response.headers.set(name, value);
	return response;
};
