<script lang="ts">
	import { resolve } from '$app/paths';
	import Mitmachen from '#lib/components/ui/braunschweig2035/Mitmachen.svelte';
	import Cta from '#lib/components/ui/braunschweig2035/Cta.svelte';
	import Hero from '#lib/components/ui/braunschweig2035/Hero.svelte';
	import Blog from '#lib/components/ui/Blog.svelte';
	import Icon from '#lib/components/icons/Icon.svelte';

	export let data;
	const { posts } = data;
</script>

<div class="space-y-5">
	<!-- HERO SECTION -->
	<Hero />

	<!-- THEMEN SECTION -->
	<section id="themen" class="reveal card scroll-mt-24 py-12">
		<div class="px-4 sm:px-6 lg:px-8">
			<div class="text-center mb-12">
				<h2 class="section-title">
					Wofür ich mich <span class="text-accent">einsetze</span>
				</h2>
				<p class="mt-4 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
					Drei zentrale Themen, die unsere Stadt bewegen – und meine Lösungsansätze
				</p>
			</div>

			<div class="grid md:grid-cols-3 gap-8">
				<!-- Thema 1 -->
				<div class="card p-6">
					<div
						class="w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-4"
					>
						<Icon name="earth" classes="h-6 w-6 stroke-20" />
					</div>
					<h3 class="subsection-title mb-3">Klimaneutrale Stadt</h3>
					<p class="text-zinc-600 dark:text-zinc-400 mb-4">
						Bis 2035 soll Braunschweig klimaneutral werden – mit sozialem Ausgleich und innovativen
						Lösungen für die Bereiche Energie, Verkehr und Bauen.
					</p>
					<a href={resolve('/braunschweig2035/climate')} class="link inline-block py-1 font-medium">
						Mehr erfahren
					</a>
				</div>

				<!-- Thema 2 -->
				<div class="card p-6">
					<div
						class="w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-4"
					>
						<Icon name="pin" classes="h-6 w-6" />
					</div>
					<h3 class="subsection-title mb-3">Lebenswerte Quartiere</h3>
					<p class="text-zinc-600 dark:text-zinc-400 mb-4">
						Entsiegelung vorantreiben, Grünflächen erhalten und lebendige Nachbarschaften für alle
						Generationen fördern. Für eine klimaresiliente Stadt, in der alle gut leben können!
					</p>
					<a
						href={resolve('/braunschweig2035/quartiere')}
						class="link inline-block py-1 font-medium"
					>
						Mehr erfahren
					</a>
				</div>

				<!-- Thema 3 -->
				<div class="card p-6">
					<div
						class="w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-4"
					>
						<Icon name="lightning" classes="h-6 w-6" />
					</div>
					<h3 class="subsection-title mb-3">Moderne Mobilität</h3>
					<p class="text-zinc-600 dark:text-zinc-400 mb-4">
						Sichere Rad- und Fußwege, ein attraktiver ÖPNV und mehr Verkehrsberuhigung sind wichtig,
						damit sich alle gut und sicher in der Stadt fortbewegen können.
					</p>
					<a
						href={resolve('/braunschweig2035/mobilitaet')}
						class="link inline-block py-1 font-medium"
					>
						Mehr erfahren
					</a>
				</div>
			</div>
		</div>
	</section>

	<!-- AKTUELLES SECTION -->
	<section class="reveal py-8">
		<div class="px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between items-center mb-12">
				<div>
					<h2 class="section-title">
						Aktuelles <span class="text-accent">aus Braunschweig</span>
					</h2>
					<p class="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
						Neuigkeiten, Veranstaltungen und meine Positionen zu aktuellen Themen
					</p>
				</div>
			</div>

			{#await posts then loadedPosts}
				{#if loadedPosts.length === 0}
					<p class="text-zinc-600 dark:text-zinc-400 text-center">
						Aktuell keine Beiträge gefunden. <br /> Bitte schauen Sie später noch einmal vorbei.
					</p>
				{/if}
			{/await}
			<Blog {posts} limit={4} />

			<div class="text-center mt-12">
				<a href={resolve('/#posts')} class="btn btn-lg btn-secondary"> Alle Beiträge anzeigen </a>
			</div>
		</div>
	</section>

	<!-- MITMACHEN SECTION -->
	<Mitmachen />

	<!-- ABSCHLUSS CTA -->
	<Cta />
</div>
