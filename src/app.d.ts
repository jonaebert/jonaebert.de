// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces
declare global {
	// Wird beim Build per Vite `define` aus package.json gesetzt.
	const __APP_VERSION__: string;

	interface Window {
		// Cloudflare Turnstile (wird per Script nachgeladen, siehe Turnstile.svelte)
		turnstile?: {
			render: (container: Element | string, params: Record<string, unknown>) => string;
			reset: (widgetId?: string) => void;
			remove: (widgetId: string) => void;
		};
	}

	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
