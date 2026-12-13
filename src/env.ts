import { defineEnvVars } from '@sveltejs/kit/env';

// Laufzeit-Konfiguration: Die Werte kommen beim Start aus der Umgebung des
// Containers (Coolify), nicht aus dem Build/Image. Alle sind privat (nur
// serverseitig abrufbar) und nicht statisch, also nicht im Bundle enthalten.
// Der Turnstile-Site-Key wird bewusst nur über die Contact-Seite ausgeliefert,
// weil er für das Widget im Browser zwangsläufig öffentlich ist.
// Beim Build (Analyse der App) sind die Werte nicht gesetzt; fehlende Werte werden
// deshalb erst bei der Nutzung geprüft (src/lib/server/env.ts).
const runtime = (value: string | undefined) => value ?? '';

export const variables = defineEnvVars({
	JE_API_BASE_URL: { schema: runtime, description: 'Basis-URL der jonaebert.de-API' },
	JE_CMS_BASE_URL: {
		schema: runtime,
		description: 'Basis-URL des CMS (Medien werden über /cms proxied)'
	},
	JE_N8N_CONTACT_URL: { schema: runtime, description: 'n8n-Webhook für das Kontaktformular' },
	JE_TURNSTILE_SITE_KEY: { schema: runtime, description: 'Cloudflare Turnstile Site-Key' }
});
