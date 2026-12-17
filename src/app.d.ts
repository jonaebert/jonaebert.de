// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces
declare global {
	// Wird beim Build per Vite `define` aus package.json gesetzt.
	const __APP_VERSION__: string;

	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
