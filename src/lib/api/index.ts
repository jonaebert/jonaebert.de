import { createApiClient } from './client';
import { apiBaseUrl } from '#lib/server/env.js';

// Nur serverseitig nutzbar: die API-URL kommt zur Laufzeit aus der Umgebung.
export function api(fetchFn: typeof fetch) {
	return createApiClient(apiBaseUrl(), fetchFn);
}
