<script lang="ts">
	import { resolve } from '$app/paths';
	import HomeHero from '#lib/components/home/HomeHero.svelte';
	import LatestPosts from '#lib/components/home/LatestPosts.svelte';
	import UpcomingEvents from '#lib/components/home/UpcomingEvents.svelte';
	import BezirksKarte from '#lib/components/home/BezirksKarte.svelte';

	export let data;
	const { posts, events, portraitCopyright } = data;

	// Strukturierte Daten (Schema.org Person), damit Suchmaschinen Name, Rolle und Profile erkennen
	const personLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: 'Jona Ebert',
		jobTitle: 'Ratsmitglied und Stadtbezirksratsmitglied in Braunschweig',
		url: 'https://jonaebert.de/',
		sameAs: [
			'https://www.instagram.com/jonaebertbs',
			'https://www.threads.net/@jonaebertbs',
			'https://mastodon.social/@jonaebertbs',
			'https://bsky.app/profile/jonaebertbs.bsky.social',
			'https://wsocial.eu/profile/jonaebertbs.wsocial.eu',
			'https://www.youtube.com/@jonaebertbs',
			'https://www.tiktok.com/@jonaebertbs',
			'https://www.linkedin.com/in/jonaebert',
			'https://github.com/jonaebert'
		]
	}).replace(/</g, '\\u003c');
</script>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON-LD, "<" wird maskiert; kein Nutzereingabe-HTML -->
	{@html `<script type="application/ld+json">${personLd}</${'script'}>`}
</svelte:head>

<div class="grid gap-fib-55">
	<HomeHero {portraitCopyright} />

	<LatestPosts {posts} failed={data.postsFailed} />

	<UpcomingEvents {events} failed={data.eventsFailed} />

	<section class="reveal" aria-labelledby="bezirke-title">
		<h2 id="bezirke-title" class="section-title section-bar">Meine Bezirke</h2>
		<div class="mt-fib-21">
			<BezirksKarte />
		</div>
	</section>

	<section
		class="reveal relative overflow-hidden rounded-fib-21 bg-grashalm p-fib-21 text-tanne-deep sm:p-fib-34"
	>
		<div class="relative flex flex-col items-start gap-fib-21 sm:max-w-[65%]">
			<div>
				<h2 class="text-fib-21 font-semibold tracking-tight">Sprechen Sie mich an</h2>
				<p class="mt-fib-5">Ich habe ein offenes Ohr für Ihre Anliegen.</p>
			</div>
			<a
				href={resolve('/contact')}
				class="btn btn-lg bg-tanne text-white hover:bg-tanne-deep focus-visible:ring-tanne-deep"
			>
				Kontakt aufnehmen
			</a>
		</div>
	</section>
</div>
