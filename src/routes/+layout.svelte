<script lang="ts">
	// Importe
	import { onMount } from 'svelte';
	import '../app.css';

	// Import von Layout-Komponenten
	import Header from '#lib/components/layout/Header.svelte';
	import Footer from '#lib/components/layout/Footer.svelte';

	//Import von Theme Store
	import { applyTheme, getStoredTheme } from '#lib/util/theme.js';

	// Initialisierung Variablen
	import { page } from '$app/state';
	import { pageTitle, routeTitles } from '#lib/util/title.js';

	let { children } = $props();

	// Seiten-Titel dynamisch setzen (einheitliches Format, siehe #lib/util/title). $derived
	// folgt dem Seitenwechsel, ein "$:" mit importiertem Objekt würde nur einmal laufen.
	const pageTitleText = $derived(pageTitle(routeTitles[page.url.pathname]));
	// Theme Toggle
	onMount(() => {
		const storedTheme = getStoredTheme();
		applyTheme(storedTheme);

		//Reagiere auf System-Theme Änderungen
		const matchMedia = window.matchMedia('(prefers-color-scheme: dark)');
		const handlerTheme = () => {
			if ((document.documentElement.dataset.theme ?? 'system') === 'system') {
				applyTheme('system');
			}
		};
		matchMedia.addEventListener?.('change', handlerTheme);
		return () => matchMedia.removeEventListener?.('change', handlerTheme);
	});
</script>

<svelte:head>
	<title>{pageTitleText}</title>
</svelte:head>

<div class="min-h-dvh bg-sand text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
	<Header />
	<main class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
		{@render children()}
	</main>
	<Footer />
</div>
