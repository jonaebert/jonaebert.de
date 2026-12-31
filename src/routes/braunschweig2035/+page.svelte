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

<div class="space-y-fib-21">
	<!-- HERO SECTION -->
	<Hero />

	<!-- THEMEN SECTION -->
	<section id="themen" class="reveal card scroll-mt-24 py-fib-55">
		<div class="px-fib-13 sm:px-fib-21 lg:px-fib-34">
			<div class="text-center mb-fib-55">
				<h2 class="section-title">
					Wofür ich mich <span class="text-accent">einsetze</span>
				</h2>
				<p
					class="mt-fib-13 text-fib-16 sm:text-fib-21 text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto"
				>
					Drei zentrale Themen, die unsere Stadt bewegen – und meine Lösungsansätze
				</p>
			</div>

			<div class="grid md:grid-cols-3 gap-fib-34">
				<!-- Thema 1 -->
				<div class="card p-fib-21">
					<div
						class="w-fib-55 h-fib-55 bg-accent/10 text-accent rounded-fib-13 flex items-center justify-center mb-fib-13"
					>
						<Icon name="earth" classes="h-fib-21 w-fib-21 stroke-20" />
					</div>
					<h3 class="subsection-title mb-fib-13">Klimaneutrale Stadt</h3>
					<p class="text-zinc-600 dark:text-zinc-400 mb-fib-13">
						Bis 2035 soll Braunschweig klimaneutral werden – mit sozialem Ausgleich und innovativen
						Lösungen für die Bereiche Energie, Verkehr und Bauen.
					</p>
					<a
						href={resolve('/braunschweig2035/climate')}
						class="link tap-y inline-flex items-center py-fib-5 font-medium"
					>
						Mehr erfahren
					</a>
				</div>

				<!-- Thema 2 -->
				<div class="card p-fib-21">
					<div
						class="w-fib-55 h-fib-55 bg-accent/10 text-accent rounded-fib-13 flex items-center justify-center mb-fib-13"
					>
						<Icon name="pin" classes="h-fib-21 w-fib-21" />
					</div>
					<h3 class="subsection-title mb-fib-13">Lebenswerte Quartiere</h3>
					<p class="text-zinc-600 dark:text-zinc-400 mb-fib-13">
						Entsiegelung vorantreiben, Grünflächen erhalten und lebendige Nachbarschaften für alle
						Generationen fördern. Für eine klimaresiliente Stadt, in der alle gut leben können!
					</p>
					<a
						href={resolve('/braunschweig2035/quartiere')}
						class="link tap-y inline-flex items-center py-fib-5 font-medium"
					>
						Mehr erfahren
					</a>
				</div>

				<!-- Thema 3 -->
				<div class="card p-fib-21">
					<div
						class="w-fib-55 h-fib-55 bg-accent/10 text-accent rounded-fib-13 flex items-center justify-center mb-fib-13"
					>
						<Icon name="lightning" classes="h-fib-21 w-fib-21" />
					</div>
					<h3 class="subsection-title mb-fib-13">Moderne Mobilität</h3>
					<p class="text-zinc-600 dark:text-zinc-400 mb-fib-13">
						Sichere Rad- und Fußwege, ein attraktiver ÖPNV und mehr Verkehrsberuhigung sind wichtig,
						damit sich alle gut und sicher in der Stadt fortbewegen können.
					</p>
					<a
						href={resolve('/braunschweig2035/mobilitaet')}
						class="link tap-y inline-flex items-center py-fib-5 font-medium"
					>
						Mehr erfahren
					</a>
				</div>
			</div>
		</div>
	</section>

	<!-- AKTUELLES SECTION -->
	<section class="reveal py-fib-34">
		<div class="px-fib-13 sm:px-fib-21 lg:px-fib-34">
			<div class="flex justify-between items-center mb-fib-55">
				<div>
					<h2 class="section-title">
						Aktuelles <span class="text-accent">aus Braunschweig</span>
					</h2>
					<p class="mt-fib-8 text-fib-16 sm:text-fib-21 text-zinc-600 dark:text-zinc-400">
						Neuigkeiten, Veranstaltungen und meine Positionen zu aktuellen Themen
					</p>
				</div>
			</div>

			{#if !data.postsFailed && posts.length === 0}
				<p class="text-zinc-600 dark:text-zinc-400 text-center">
					Aktuell keine Beiträge gefunden. <br /> Bitte schauen Sie später noch einmal vorbei.
				</p>
			{/if}
			<Blog {posts} failed={data.postsFailed} limit={4} />

			<div class="text-center mt-fib-55">
				<a href={resolve('/#posts')} class="btn btn-lg btn-secondary"> Alle Beiträge anzeigen </a>
			</div>
		</div>
	</section>

	<!-- MITMACHEN SECTION -->
	<Mitmachen />

	<!-- ABSCHLUSS CTA -->
	<Cta />
</div>
