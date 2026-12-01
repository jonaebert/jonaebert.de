<script lang="ts">
	import Mitmachen from '#lib/components/ui/braunschweig2035/Mitmachen.svelte';
	import Cta from '#lib/components/ui/braunschweig2035/Cta.svelte';
	import Hero from '#lib/components/ui/braunschweig2035/Hero.svelte';
	import Blog from '#lib/components/ui/Blog.svelte';
	import Icon from '#lib/components/icons/Icon.svelte';

	export let data;
	const { posts } = data;
</script>

<div
	class="font-barlow bg-grashalm text-zinc-900 dark:text-white rounded-2xl border border-zinc-200/70 dark:border-zinc-800/70 overflow-hidden"
>
	<!-- HERO SECTION -->
	<Hero />

	<!-- THEMEN SECTION -->
	<section id="themen" class="py-20 bg-zinc-50 dark:bg-zinc-900">
		<div class="px-4 sm:px-6 lg:px-8">
			<div class="text-center mb-12">
				<h2
					class="font-barlow-condensed uppercase text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white"
				>
					Wofür ich mich <span class="text-accent">einsetze</span>
				</h2>
				<p class="mt-4 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
					Drei zentrale Themen, die unsere Stadt bewegen – und meine Lösungsansätze
				</p>
			</div>

			<div class="grid md:grid-cols-3 gap-8">
				<!-- Thema 1 -->
				<div
					class="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-sm hover:shadow-lg transition-shadow"
				>
					<div
						class="w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-4"
					>
						<Icon name="earth" classes="h-6 w-6 stroke-20" />
					</div>
					<h3 class="text-xl font-bold mb-3">Klimaneutrale Stadt</h3>
					<p class="text-zinc-600 dark:text-zinc-400 mb-4">
						Bis 2035 soll Braunschweig klimaneutral werden – mit sozialem Ausgleich und innovativen
						Lösungen für die Bereiche Energie, Verkehr und Bauen.
					</p>
					<a href="/braunschweig2035/climate" class="text-accent font-medium hover:underline"
						>Mehr erfahren</a
					>
				</div>

				<!-- Thema 2 -->
				<div
					class="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-sm hover:shadow-lg transition-shadow"
				>
					<div
						class="w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-4"
					>
						<Icon name="pin" classes="h-6 w-6" />
					</div>
					<h3 class="text-xl font-bold mb-3">Lebenswerte Quartiere</h3>
					<p class="text-zinc-600 dark:text-zinc-400 mb-4">
						Entsiegelung vorantreiben, Grünflächen erhalten und lebendige Nachbarschaften für alle
						Generationen fördern. Für eine klimaresiliente Stadt, in der alle gut leben können!
					</p>
					<!--<a href="/wohnraum" class="text-accent font-medium hover:underline">Mehr erfahren</a>-->
				</div>

				<!-- Thema 3 -->
				<div
					class="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-sm hover:shadow-lg transition-shadow"
				>
					<div
						class="w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-4"
					>
						<Icon name="lightning" classes="h-6 w-6" />
					</div>
					<h3 class="text-xl font-bold mb-3">Moderne Mobilität</h3>
					<p class="text-zinc-600 dark:text-zinc-400 mb-4">
						Sichere Radwege, ein attraktiver ÖPNV und autofreie Zonen sind wichtig, damit sich alle
						gut und sicher in der Stadt fortbewegen können.
					</p>
					<!--<a href="/mobilitaet" class="text-accent font-medium hover:underline">Mehr erfahren</a>-->
				</div>
			</div>
		</div>
	</section>

	<!-- AKTUELLES SECTION -->
	<section class="py-20">
		<div class="px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between items-center mb-12">
				<div>
					<h2
						class="font-barlow-condensed uppercase text-3xl md:text-4xl text-zinc-900 dark:text-white"
					>
						Aktuelles <span class="text-tanne">zur Wahl</span>
					</h2>
					<p class="mt-2 text-lg text-zinc-600 dark:text-zinc-800">
						Neuigkeiten, Veranstaltungen und meine Positionen zu aktuellen Themen
					</p>
				</div>
			</div>

			{#if posts.length === 0}
				<p class="text-zinc-600 dark:text-zinc-800 text-center">
					Aktuell keine Beiträge zur Kommunalwahl gefunden. <br /> Bitte schauen Sie später noch einmal
					vorbei.
				</p>
			{:else}
				<Blog {posts} limit={4} />
			{/if}

			<div class="text-center mt-12">
				<a href="/#posts" class="btn btn-lg btn-secondary"> Alle Beiträge anzeigen </a>
			</div>
		</div>
	</section>

	<!-- MITMACHEN SECTION -->
	<Mitmachen />

	<!-- ABSCHLUSS CTA -->
	<Cta />
</div>
