<script lang="ts">
	import HomeHero from '#lib/components/home/HomeHero.svelte';
	import LatestPosts from '#lib/components/home/LatestPosts.svelte';
	import UpcomingEvents from '#lib/components/home/UpcomingEvents.svelte';
	import Wahlbereiche from '#lib/components/ui/Wahlbereiche.svelte';

	export let data;
	const { posts, events, portraitCopyright } = data;
</script>

<div class="grid gap-12">
	<HomeHero {portraitCopyright} />

	<LatestPosts {posts} />

	<UpcomingEvents {events} />

	<!-- Platzhalter bis zur Karte der Stadtbezirke (Phase 3) -->
	<section aria-labelledby="bezirke-title">
		<h2 id="bezirke-title" class="section-title">Meine Bezirke</h2>
		<div class="card-muted mt-5 p-5 sm:p-6">
			<Wahlbereiche />
		</div>
	</section>

	<section
		class="card-muted flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
	>
		<div>
			<h2 class="section-title">Sprechen Sie mich an</h2>
			<p class="mt-1 text-zinc-600 dark:text-zinc-400">
				Ich habe ein offenes Ohr für Ihre Anliegen.
			</p>
		</div>
		<a href="/contact" class="btn btn-primary btn-lg">Kontakt aufnehmen</a>
	</section>
</div>
