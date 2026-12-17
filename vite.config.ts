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
