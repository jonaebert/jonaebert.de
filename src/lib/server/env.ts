// Laufzeit-Konfiguration (nur Server), definiert in src/env.ts. Kein VITE_-Präfix,
// da solche Variablen in den Client-Bundle eingebaut werden könnten.
import {
	JE_API_BASE_URL,
	JE_CMS_BASE_URL,
	JE_N8N_CONTACT_URL,
	JE_TURNSTILE_SITE_KEY
} from '$app/env/private';

function required(key: string, value: string): string {
	const v = value.trim();
	if (!v) throw new Error(`Missing required environment variable: ${key}`);
	return v;
}

const trimSlash = (v: string) => v.replace(/\/+$/, '');

export const apiBaseUrl = () => trimSlash(required('JE_API_BASE_URL', JE_API_BASE_URL));
export const cmsBaseUrl = () => trimSlash(required('JE_CMS_BASE_URL', JE_CMS_BASE_URL));
export const n8nContactUrl = () => required('JE_N8N_CONTACT_URL', JE_N8N_CONTACT_URL);
// Der Site-Key ist für Turnstile im Browser zwangsläufig öffentlich.
export const turnstileSiteKey = () => required('JE_TURNSTILE_SITE_KEY', JE_TURNSTILE_SITE_KEY);
