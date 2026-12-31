<script lang="ts">
	import { resolve } from '$app/paths';
	// Gemeinsamer Abschnitt „Machen Sie mit!“ der Braunschweig-2035-Seiten
	import Icon from '#lib/components/icons/Icon.svelte';
</script>

<section id="mitmachen" class="card scroll-mt-24 py-fib-55">
	<div class="px-fib-13 sm:px-fib-21 lg:px-fib-34">
		<div class="text-center mb-fib-55">
			<h2 class="section-title">
				Machen Sie <span class="text-accent">mit!</span>
			</h2>
			<p
				class="mt-fib-13 text-fib-16 sm:text-fib-21 text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto"
			>
				Gemeinsam können wir Braunschweig verändern. Hier sind einige Möglichkeiten, wie Sie mich
				dabei unterstützen können.
			</p>
		</div>

		<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-fib-34">
			<!-- Unterstützung 1 -->
			<div class="card p-fib-21">
				<div
					class="w-fib-55 h-fib-55 bg-accent/10 text-accent rounded-fib-13 flex items-center justify-center mb-fib-13"
				>
					<Icon name="star" classes="h-fib-21 w-fib-21" />
				</div>
				<h3 class="subsection-title mb-fib-13">Aktiv werden</h3>
				<p class="text-zinc-600 dark:text-zinc-400 mb-fib-13">
					Machen Sie mit bei Aktionen, an Infoständen oder in unseren Arbeitsgruppen – jede Hilfe
					zählt!
				</p>
				<a
					href="https://gruenebs.de"
					target="_blank"
					class="link tap-y inline-flex items-center font-medium"
				>
					Mehr erfahren
				</a>
			</div>

			<!-- Unterstützung 2 -->
			<div class="card p-fib-21">
				<div
					class="w-fib-55 h-fib-55 bg-accent/10 text-accent rounded-fib-13 flex items-center justify-center mb-fib-13"
				>
					<Icon name="donation" classes="h-fib-21 w-fib-21" />
				</div>
				<h3 class="subsection-title mb-fib-13">Spenden</h3>
				<p class="text-zinc-600 dark:text-zinc-400 mb-fib-13">
					Finanzielle Unterstützung hilft uns dabei, grüne Politik in Braunschweig sichtbar zu
					machen und voranzubringen.
				</p>
				<div class="text-fib-13 text-zinc-600 dark:text-zinc-400 mb-fib-13">
					<p class="font-bold">HINWEIS:</p>
					<p>
						Ich selbst nehme keine Spenden an. Wenn Sie unsere Arbeit in Braunschweig jedoch
						unterstützen möchten, haben Sie die Möglichkeit, an den Kreisverband von BÜNDNIS 90/DIE
						GRÜNEN Braunschweig zu spenden.
					</p>
				</div>
				<a
					href="https://gruenebs.de"
					target="_blank"
					class="link tap-y inline-flex items-center font-medium"
				>
					Jetzt spenden
				</a>
			</div>

			<!-- Unterstützung 3 -->
			<div class="card p-fib-21">
				<div
					class="w-fib-55 h-fib-55 bg-accent/10 text-accent rounded-fib-13 flex items-center justify-center mb-fib-13"
				>
					<Icon name="comment" classes="h-fib-21 w-fib-21" />
				</div>
				<h3 class="subsection-title mb-fib-13">Ideen einbringen</h3>
				<p class="text-zinc-600 dark:text-zinc-400 mb-fib-13">
					Ihre Meinung ist mir wichtig! Teilen Sie mir Ihre Anliegen und Vorschläge für Braunschweig
					mit.
				</p>
				<a href={resolve('/contact')} class="link tap-y inline-flex items-center font-medium">
					Kontakt aufnehmen
				</a>
			</div>
		</div>
	</div>
</section>
