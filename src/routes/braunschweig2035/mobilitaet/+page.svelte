<script lang="ts">
	import Mitmachen from '#lib/components/ui/braunschweig2035/Mitmachen.svelte';
	import Cta from '#lib/components/ui/braunschweig2035/Cta.svelte';
	import Hero from '#lib/components/ui/braunschweig2035/Hero.svelte';
	import Icon from '#lib/components/icons/Icon.svelte';
	import type { IconName } from '#lib/components/icons/index.js';

	const slogan = 'Moderne Mobilität für alle';

	// Positionen orientiert am Kommunalwahlprogramm 2026 von BÜNDNIS 90/DIE GRÜNEN Braunschweig
	const themenbereiche: { titel: string; beschreibung: string; icon: IconName }[] = [
		{
			titel: 'Attraktiver ÖPNV',
			beschreibung:
				'Bus und Bahn sind das Rückgrat der Mobilitätswende. Ich setze mich für dichtere Takte, einen schnelleren Ausbau der Stadtbahn nach dem Konzept Stadt.Bahn.Plus, Vorrang an Ampeln und Busspuren dort, wo sie Sinn ergeben, ein. Wo möglich sollen Stadtbahntrassen begrünte Gleisbetten bekommen. On-Demand-Verkehre und Nachtbusse ergänzen das Angebot.',
			icon: 'lightning'
		},
		{
			titel: 'Bezahlbar mobil',
			beschreibung:
				'Mobilität muss für alle bezahlbar sein. Dafür braucht es günstige Tickets für Schüler:innen, Auszubildende und Studierende, Angebote für Familien, Alleinerziehende und Senior:innen sowie starke Sozialtickets. Langfristig streben wir einen kostenlosen ÖPNV für alle jungen Menschen in Schule, Ausbildung, Studium und Freiwilligendienst an.',
			icon: 'donation'
		},
		{
			titel: 'Fahrradstadt Braunschweig',
			beschreibung:
				'Schon 26 % der Wege werden hier mit dem Rad zurückgelegt. Ich möchte ein durchgängiges, sicheres Netz: sanierte Radwege mit ausreichender Breite, durchgehend geschützte Radwege, Hauptradrouten zwischen den Stadtteilen, regionale Radschnellwege nach Salzgitter und Wolfenbüttel sowie die Vollendung des Ringgleises mit dem Lückenschluss über die Echobrücke.',
			icon: 'compass'
		},
		{
			titel: 'Sichere Wege, Vision Zero',
			beschreibung:
				'Unser Ziel ist ein Braunschweig ohne Verkehrstote und Schwerverletzte. Dazu gehören eine klare Trennung von Rad-, Fuß- und Autoverkehr, sichere Querungshilfen und Tempo 30 als Regel, vor allem vor Kitas, Schulen und Senioreneinrichtungen. Wo möglich, soll nachts Tempo 30 auch auf Hauptverkehrsstraßen gelten.',
			icon: 'scale'
		},
		{
			titel: 'Zu Fuß komfortabel unterwegs',
			beschreibung:
				'Zufußgehen soll die komfortabelste Wahl werden: mit verbindlichen Mindeststandards für breite, barrierefreie Gehwege, durchgehenden Übergängen, taktilen Leitsystemen, Sitzmöglichkeiten, guter Beleuchtung und Schatten durch Bäume. Ausgewählte Fußwege werten wir nach Aachener Vorbild auf.',
			icon: 'pin'
		},
		{
			titel: 'Innenstadt neu ordnen',
			beschreibung:
				'Die Innenstadt soll für alle gut erreichbar bleiben, mit weniger Stau und Lärm und mehr Platz für Menschen. Ein modernes Parkraummanagement mit mehr Anwohnendenparken und digitalem Parkleitsystem entlastet die Wohnquartiere. Carsharing, Bikesharing wie der VeloLeo an weiteren Umsteigepunkten und feste Abstellstationen für E-Scooter ergänzen den Umweltverbund.',
			icon: 'meet'
		},
		{
			titel: 'Sicher parken, bequem umsteigen',
			beschreibung:
				'Stark genutzte Haltestellen bekommen sichere Fahrradabstellanlagen, Park+Ride wird mit kurzen Wegen und sicheren Plätzen attraktiver. In der Innenstadt und an den Bahnhöfen setze ich mich für moderne, rund um die Uhr erreichbare Fahrradparkhäuser mit Ladestationen und Werkstätten ein. Lastenräder und Fahrradanhänger fördern wir weiter.',
			icon: 'check'
		}
	];
</script>

<div class="space-y-5">
	<!-- HERO SECTION -->
	<Hero {slogan} />

	<!-- Themenbereiche -->
	<section class="my-12 px-4 sm:px-6 lg:px-8 space-y-8">
		<p class="max-w-3xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
			Gute Mobilität entscheidet darüber, wie lebenswert unsere Stadt ist. Ich möchte, dass alle
			sicher, bezahlbar und klimafreundlich ans Ziel kommen, unabhängig von Alter, Einkommen oder
			Wohnort, und dass der öffentliche Raum fair aufgeteilt wird.
		</p>

		<div class="grid gap-8 md:grid-cols-2">
			{#each themenbereiche as bereich}
				<div class="card-muted p-6">
					<div
						class="w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-4"
					>
						<Icon name={bereich.icon} classes="h-6 w-6" />
					</div>
					<h2 class="subsection-title mb-3">
						{bereich.titel}
					</h2>
					<p class="text-zinc-600 dark:text-zinc-300 leading-relaxed">
						{bereich.beschreibung}
					</p>
				</div>
			{/each}
		</div>

		<div>
			<a href="/braunschweig2035#themen" class="link font-medium">Alle Themen ansehen</a>
		</div>
	</section>

	<!-- MITMACHEN SECTION -->
	<Mitmachen />

	<!-- ABSCHLUSS CTA -->
	<Cta />
</div>
