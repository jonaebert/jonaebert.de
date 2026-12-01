<script lang="ts">
	// Gemeinsamer Abschnitt „Machen Sie mit!“ der Braunschweig-2035-Seiten
	import Icon from '#lib/components/icons/Icon.svelte';
</script>

<section id="mitmachen" class="py-20 bg-zinc-50 dark:bg-zinc-900">
	<div class="px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2
				class="font-barlow-condensed uppercase text-3xl md:text-4xl text-zinc-900 dark:text-white"
			>
				Machen Sie <span class="text-accent">mit!</span>
			</h2>
			<p class="mt-4 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
				Gemeinsam können wir Braunschweig verändern. Hier sind einige Möglichkeiten, wie Sie mich
				dabei unterstützen können.
			</p>
		</div>

		<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
			<!-- Unterstützung 1 -->
			<div class="card p-6 shadow-sm transition-shadow hover:shadow-lg">
				<div
					class="w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-4"
				>
					<Icon name="star" classes="h-6 w-6" />
				</div>
				<h3
					class="mb-3 text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
				>
					Wahlkampf unterstützen
				</h3>
				<p class="text-zinc-600 dark:text-zinc-400 mb-4">
					Helfen Sie mit bei Plakataktionen, an Infoständen oder beim digitalen Wahlkampf – jede
					Hilfe zählt!
				</p>
				<a
					href="https://gruene-braunschweig.gruenes-cms.de/startseite-1"
					target="_blank"
					class="text-accent font-medium hover:underline">Mehr erfahren</a
				>
			</div>

			<!-- Unterstützung 2 -->
			<div class="card p-6 shadow-sm transition-shadow hover:shadow-lg">
				<div
					class="w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-4"
				>
					<Icon name="donation" classes="h-6 w-6" />
				</div>
				<h3
					class="mb-3 text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
				>
					Spenden
				</h3>
				<p class="text-zinc-600 dark:text-zinc-400 mb-4">
					Finanzielle Unterstützung hilft uns dabei, den Wahlkampf professionell zu führen und eine
					hohe Sichtbarkeit zu erreichen.
				</p>
				<div class="text-xs text-zinc-600 dark:text-zinc-400 mb-4">
					<p class="font-bold">HINWEIS:</p>
					<p>
						Ich selbst nehme keine Spenden an. Wenn Sie unseren Wahlkampf in Braunschweig jedoch
						unterstützen möchten, haben Sie die Möglichkeit, an den Kreisverband von BÜNDNIS 90/DIE
						GRÜNEN Braunschweig zu spenden.
					</p>
				</div>
				<a
					href="https://gruene-braunschweig.de"
					target="_blank"
					class="text-accent font-medium hover:underline">Jetzt spenden</a
				>
			</div>

			<!-- Unterstützung 3 -->
			<div class="card p-6 shadow-sm transition-shadow hover:shadow-lg">
				<div
					class="w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-4"
				>
					<Icon name="comment" classes="h-6 w-6" />
				</div>
				<h3
					class="mb-3 text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
				>
					Ideen einbringen
				</h3>
				<p class="text-zinc-600 dark:text-zinc-400 mb-4">
					Ihre Meinung ist mir wichtig! Teilen Sie mir Ihre Anliegen und Vorschläge für Braunschweig
					mit.
				</p>
				<a href="/contact" class="text-accent font-medium hover:underline">Kontakt aufnehmen</a>
			</div>
		</div>
	</div>
</section>
