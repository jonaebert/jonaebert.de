import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import tailwindcss from '@tailwindcss/vite';
import { boneyardPlugin } from 'boneyard-js/vite';

// Version des gebauten Commits (package.json); das Release-Image wird aus dem passenden Tag gebaut.
const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

export default defineConfig(() => {
	return {
		define: {
			__APP_VERSION__: JSON.stringify(version)
		},
		plugins: [
			sveltekit({
				// Consult https://kit.svelte.dev/docs/integrations#preprocessors
				// for more information about preprocessors
				preprocess: [vitePreprocess()],
				extensions: ['.svelte'],
				// adapter-auto only supports some environments, see https://kit.svelte.dev/docs/adapter-auto for a list.
				// If your environment is not supported or you settled on a specific environment, switch out the adapter.
				// See https://kit.svelte.dev/docs/adapters for more information about adapters.
				adapter: adapter(),

				// Content-Security-Policy. SvelteKit ergänzt je Anfrage eine Nonce für die eigenen
				// Skripte (und über %sveltekit.nonce% für das Theme-Skript in app.html).
				// Die übrigen Sicherheits-Header setzt src/hooks.server.ts.
				csp: {
					mode: 'auto',
					directives: {
						'default-src': ['self'],
						'script-src': [
							'self',
							'https://challenges.cloudflare.com', // Turnstile
							// Svelte gibt an <img> serverseitig onload/onerror="this.__e=event" aus.
							// Der Hash erlaubt genau diesen Handler, keine anderen.
							'unsafe-hashes',
							'sha256-7dQwUgLau1NFCCGjfn9FsYptB6ZtWxJin6VohGIu20I='
						],
						// style-Attribute werden an vielen Stellen genutzt, auch von Svelte selbst
						'style-src': ['self', 'unsafe-inline'],
						'img-src': ['self', 'data:'],
						'frame-src': ['https://challenges.cloudflare.com'], // Turnstile
						'object-src': ['none'],
						'base-uri': ['self'],
						'form-action': ['self'],
						'frame-ancestors': ['none']
					}
				},

				prerender: {
					handleMissingId(id, path) {
						console.warn(`Missing ID: ${id} on path: ${path}`);

						return true;
					},

					handleHttpError(path) {
						console.warn(`HTTP-Error: ${path}`);

						return true;
					}
				}
			}),
			tailwindcss(),
			boneyardPlugin()
		]
	};
});
