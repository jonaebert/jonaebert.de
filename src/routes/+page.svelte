<script lang="ts">
	import { resolve } from '$app/paths';
	import HomeHero from '#lib/components/home/HomeHero.svelte';
	import LatestPosts from '#lib/components/home/LatestPosts.svelte';
	import UpcomingEvents from '#lib/components/home/UpcomingEvents.svelte';
	import BezirksKarte from '#lib/components/home/BezirksKarte.svelte';
	import BubbleBackground from '#lib/components/ui/BubbleBackground.svelte';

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

<div class="grid gap-12">
	<HomeHero {portraitCopyright} />

	<LatestPosts {posts} failed={data.postsFailed} />

	<UpcomingEvents {events} failed={data.eventsFailed} />

	<section class="reveal" aria-labelledby="bezirke-title">
		<h2 id="bezirke-title" class="section-title section-bar">Meine Bezirke</h2>
		<div class="mt-5">
			<BezirksKarte />
		</div>
	</section>

	<section
		class="reveal relative overflow-hidden rounded-2xl border border-zinc-200/70 bg-white p-6 text-zinc-900 sm:border-0 sm:bg-tanne sm:p-8 sm:text-sand dark:border-zinc-800/70 dark:bg-zinc-950 dark:text-zinc-100 sm:dark:bg-tanne sm:dark:text-sand"
	>
		<BubbleBackground className="hidden sm:block" ground="tanne" />
		<div class="relative flex flex-col items-start gap-4 sm:max-w-[65%]">
			<div>
				<h2 class="text-xl font-semibold tracking-tight sm:text-2xl sm:text-white">
					Sprechen Sie mich an
				</h2>
				<p class="mt-1 text-zinc-600 sm:text-sand/90 dark:text-zinc-400">
					Ich habe ein offenes Ohr für Ihre Anliegen.
				</p>
			</div>
			<a
				href={resolve('/contact')}
				class="btn btn-primary btn-lg sm:bg-grashalm sm:text-tanne-deep sm:hover:bg-grashalm/85"
			>
				Kontakt aufnehmen
			</a>
		</div>
	</section>
</div>
