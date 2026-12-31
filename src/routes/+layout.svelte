<script lang="ts">
	// Importe
	import { onMount } from 'svelte';
	import { afterNavigate, onNavigate } from '$app/navigation';
	import { setupRevealFallback } from '#lib/actions/reveal.js';
	import '../app.css';

	// Import von Layout-Komponenten
	import Header from '#lib/components/layout/Header.svelte';
	import Footer from '#lib/components/layout/Footer.svelte';

	//Import von Theme Store
	import { applyTheme, getStoredTheme } from '#lib/util/theme.js';

	// Initialisierung Variablen
	import { page } from '$app/state';
	import {
		defaultDescription,
		ownCanonical,
		pageTitle,
		routeDescriptions,
		routeTitles
	} from '#lib/util/title.js';

	let { children } = $props();

	// Seiten-Titel dynamisch setzen (einheitliches Format, siehe #lib/util/title). $derived
	// folgt dem Seitenwechsel, ein "$:" mit importiertem Objekt würde nur einmal laufen.
	const pageTitleText = $derived(pageTitle(routeTitles[page.url.pathname]));
	const path = $derived(page.url.pathname);
	const description = $derived(routeDescriptions[path] ?? defaultDescription);
	// Blog- und Terminseiten setzen Canonical und Vorschau selbst
	// Beiträge und Termine setzen auch ihre eigene Beschreibung (außer auf der Fehlerseite)
	const ownDescription = $derived(
		(path.startsWith('/blog/') || path.startsWith('/calendar/')) && page.status < 400
	);
	const isStatic = $derived(path === '/' || path in routeTitles);
	const canonical = $derived(`${page.url.origin}${path}`);
	// Seitenübergänge per View Transitions (Stufe 3), nicht bei „Bewegung reduzieren“
	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});

	// Einblenden beim Scrollen: Ersatz für Browser ohne CSS-Scroll-Timeline (bei jeder Seite neu)
	let stopReveal = () => {};
	afterNavigate(() => {
		stopReveal();
		stopReveal = setupRevealFallback();
	});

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
	{#if !ownDescription}
		<meta name="description" content={description} />
		<meta property="og:description" content={description} />
	{/if}
	<meta property="og:site_name" content="Jona Ebert" />
	<meta property="og:locale" content="de_DE" />
	<meta name="twitter:card" content="summary_large_image" />
	{#if isStatic}
		<meta property="og:image" content="{page.url.origin}/og/default.jpg" />
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
		<meta property="og:image:alt" content="Jona Ebert, Grüne Politik vor Ort." />
		<meta property="og:type" content="website" />
		<meta property="og:title" content={pageTitleText} />
		<meta property="og:url" content={canonical} />
		{#if !ownCanonical.has(path)}
			<link rel="canonical" href={canonical} />
		{/if}
	{/if}
</svelte:head>

<div class="flex min-h-dvh flex-col bg-sand text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
	<a
		href="#main"
		class="sr-only rounded-fib-13 bg-tanne px-fib-13 py-fib-8 text-fib-16 font-medium text-white focus:not-sr-only focus:fixed focus:top-fib-13 focus:left-fib-13 focus:z-50 dark:bg-accent dark:text-on-accent"
	>
		Zum Inhalt springen
	</a>
	<Header />
	<main
		id="main"
		tabindex="-1"
		class="mx-auto w-full flex-1 max-w-6xl px-fib-13 sm:px-fib-21 lg:px-fib-34 py-fib-34"
	>
		{@render children()}
	</main>
	<Footer />
</div>
