<script lang="ts">
	import HomeHero from '#lib/components/home/HomeHero.svelte';
	import LatestPosts from '#lib/components/home/LatestPosts.svelte';
	import UpcomingEvents from '#lib/components/home/UpcomingEvents.svelte';
	import BezirksKarte from '#lib/components/home/BezirksKarte.svelte';

	export let data;
	const { posts, events, portraitCopyright } = data;
</script>

<div class="grid gap-12">
	<HomeHero {portraitCopyright} />

	<LatestPosts {posts} />

	<UpcomingEvents {events} />

	<section aria-labelledby="bezirke-title">
		<h2 id="bezirke-title" class="section-title">Meine Bezirke</h2>
		<div class="mt-5">
			<BezirksKarte />
		</div>
	</section>

	<section
		class="flex flex-col items-start gap-4 rounded-2xl bg-tanne p-6 text-sand sm:flex-row sm:items-center sm:justify-between sm:p-8"
	>
		<div>
			<h2 class="text-xl font-semibold tracking-tight text-white sm:text-2xl">
				Sprechen Sie mich an
			</h2>
			<p class="mt-1 text-sand/90">Ich habe ein offenes Ohr für Ihre Anliegen.</p>
		</div>
		<a href="/contact" class="btn btn-lg bg-sand text-tanne hover:bg-white">Kontakt aufnehmen</a>
	</section>
</div>
