<script lang="ts">
	import { resolve } from '$app/paths';
	import Mitmachen from '#lib/components/ui/braunschweig2035/Mitmachen.svelte';
	import Cta from '#lib/components/ui/braunschweig2035/Cta.svelte';
	import Hero from '#lib/components/ui/braunschweig2035/Hero.svelte';
	import Gremium from '#lib/components/ui/braunschweig2035/Gremium.svelte';
	import Icon from '#lib/components/icons/Icon.svelte';
	import type { IconName } from '#lib/components/icons/index.js';

	const slogan = 'Moderne Mobilität für alle';

	// Positionen orientiert am Kommunalwahlprogramm 2026 von BÜNDNIS 90/DIE GRÜNEN Braunschweig
	const themenbereiche: {
		titel: string;
		beschreibung: string;
		icon: IconName;
		zustaendigkeit: 'rat' | 'stadtbezirksrat' | 'beides';
	}[] = [
		{
			titel: 'Attraktiver ÖPNV',
			beschreibung:
				'Bus und Bahn sind das Rückgrat der Mobilitätswende. Ich setze mich für dichtere Takte, einen schnelleren Ausbau der Stadtbahn nach dem Konzept Stadt.Bahn.Plus, Vorrang an Ampeln und Busspuren dort, wo sie Sinn ergeben, ein. Wo möglich sollen Stadtbahntrassen begrünte Gleisbetten bekommen. On-Demand-Verkehre und Nachtbusse ergänzen das Angebot.',
			icon: 'lightning',
			zustaendigkeit: 'rat'
		},
		{
			titel: 'Bezahlbar mobil',
			beschreibung:
				'Mobilität muss für alle bezahlbar sein. Dafür braucht es günstige Tickets für Schüler*innen, Auszubildende und Studierende, Angebote für Familien, Alleinerziehende und Senior*innen sowie starke Sozialtickets. Langfristig streben wir einen kostenlosen ÖPNV für alle jungen Menschen in Schule, Ausbildung, Studium und Freiwilligendienst an.',
			icon: 'donation',
			zustaendigkeit: 'rat'
		},
		{
			titel: 'Fahrradstadt Braunschweig',
			beschreibung:
				'Schon 26 % der Wege werden hier mit dem Rad zurückgelegt. Ich möchte ein durchgängiges, sicheres Netz: sanierte Radwege mit ausreichender Breite, durchgehend geschützte Radwege, Hauptradrouten zwischen den Stadtteilen, regionale Radschnellwege nach Salzgitter und Wolfenbüttel sowie die Vollendung des Ringgleises mit dem Lückenschluss über die Echobrücke.',
			icon: 'compass',
			zustaendigkeit: 'beides'
		},
		{
			titel: 'Sichere Wege, Vision Zero',
			beschreibung:
				'Unser Ziel ist ein Braunschweig ohne Verkehrstote und Schwerverletzte. Dazu gehören eine klare Trennung von Rad-, Fuß- und Autoverkehr, sichere Querungshilfen und Tempo 30 als Regel, vor allem vor Kitas, Schulen und Senioreneinrichtungen. Wo möglich, soll nachts Tempo 30 auch auf Hauptverkehrsstraßen gelten.',
			icon: 'scale',
			zustaendigkeit: 'beides'
		},
		{
			titel: 'Zu Fuß komfortabel unterwegs',
			beschreibung:
				'Zufußgehen soll die komfortabelste Wahl werden: mit verbindlichen Mindeststandards für breite, barrierefreie Gehwege, durchgehenden Übergängen, taktilen Leitsystemen, Sitzmöglichkeiten, guter Beleuchtung und Schatten durch Bäume. Ausgewählte Fußwege werten wir nach Aachener Vorbild auf.',
			icon: 'pin',
			zustaendigkeit: 'beides'
		},
		{
			titel: 'Innenstadt neu ordnen',
			beschreibung:
				'Die Innenstadt soll für alle gut erreichbar bleiben, mit weniger Stau und Lärm und mehr Platz für Menschen. Ein modernes Parkraummanagement mit mehr Anwohnendenparken und digitalem Parkleitsystem entlastet die Wohnquartiere. Carsharing, Bikesharing wie der VeloLeo an weiteren Umsteigepunkten und feste Abstellstationen für E-Scooter ergänzen den Umweltverbund.',
			icon: 'meet',
			zustaendigkeit: 'rat'
		},
		{
			titel: 'Sicher parken, bequem umsteigen',
			beschreibung:
				'Stark genutzte Haltestellen bekommen sichere Fahrradabstellanlagen, Park+Ride wird mit kurzen Wegen und sicheren Plätzen attraktiver. In der Innenstadt und an den Bahnhöfen setze ich mich für moderne, rund um die Uhr erreichbare Fahrradparkhäuser mit Ladestationen und Werkstätten ein. Lastenräder und Fahrradanhänger fördern wir weiter.',
			icon: 'check',
			zustaendigkeit: 'beides'
		}
	];

	// Beispielprojekte aus Braunschweig
	const beispiele: {
		titel: string;
		beschreibung: string;
		link: string;
		quelle: string;
		zustaendigkeit: 'rat' | 'stadtbezirksrat' | 'beides';
	}[] = [
		{
			titel: 'Veloroute Wallring',
			beschreibung:
				'Ein rund 5,5 km langer, geschlossener Radweg rund um die Innenstadt, größtenteils auf vorhandenen Fahrradstraßen. Dazu gehören ein geschützter Radfahrstreifen an der westlichen Theaterumfahrt und sichere Querungen. Er verteilt den Radverkehr aus den Stadtteilen und bindet weitere Velorouten an.',
			link: 'https://www.braunschweig.de/politik_verwaltung/ob/textarchiv/textarchiv-2023/977_Veloroute_Wallring_071223.pdf',
			quelle: 'Pressemitteilung der Stadt Braunschweig',
			zustaendigkeit: 'beides'
		},
		{
			titel: 'Ringgleis',
			beschreibung:
				'Der grüne Rad- und Fußweg auf ehemaligen Bahntrassen umrundet die Kernstadt. Noch bestehende Umwege sollen nach und nach aufgelöst werden, etwa mit dem Brückenschlag Süd. Ich möchte, dass das Ringgleis vollendet wird.',
			link: 'https://www.braunschweig.de/leben/im_gruenen/ringgleis/medien/Flyer_Ringgleis_2025_Faltblatt.pdf',
			quelle: 'Flyer der Stadt Braunschweig',
			zustaendigkeit: 'beides'
		}
	];
</script>

<div class="space-y-fib-21">
	<!-- HERO SECTION -->
	<Hero {slogan} />

	<!-- Themenbereiche -->
	<section class="my-fib-55 px-fib-21 lg:px-fib-34 space-y-fib-34">
		<p
			class="max-w-3xl text-fib-16 sm:text-fib-21 leading-relaxed text-zinc-600 dark:text-zinc-300"
		>
			Gute Mobilität entscheidet darüber, wie lebenswert unsere Stadt ist. Ich möchte, dass alle
			sicher, bezahlbar und klimafreundlich ans Ziel kommen, unabhängig von Alter, Einkommen oder
			Wohnort, und dass der öffentliche Raum fair aufgeteilt wird.
		</p>

		<div class="grid gap-fib-34 md:grid-cols-2">
			{#each themenbereiche as bereich, idx (idx)}
				<div class="reveal card-muted p-fib-21">
					<div
						class="w-fib-55 h-fib-55 bg-accent/10 text-accent rounded-fib-13 flex items-center justify-center mb-fib-21"
					>
						<Icon name={bereich.icon} classes="h-fib-21 w-fib-21" />
					</div>
					<div class="flex flex-wrap items-center gap-fib-8 mb-fib-13">
						<h2 class="subsection-title">
							{bereich.titel}
						</h2>
						<Gremium zustaendigkeit={bereich.zustaendigkeit} />
					</div>
					<p class="text-zinc-600 dark:text-zinc-300 leading-relaxed">
						{bereich.beschreibung}
					</p>
				</div>
			{/each}
		</div>
		<div class="space-y-fib-21 pt-fib-21">
			<h2 class="section-title">
				Beispielprojekte in <span class="text-accent">Braunschweig</span>
			</h2>
			<div class="grid gap-fib-34 md:grid-cols-2">
				{#each beispiele as beispiel, idx (idx)}
					<div class="card p-fib-21">
						<div class="flex flex-wrap items-center gap-fib-8 mb-fib-13">
							<h3 class="subsection-title">{beispiel.titel}</h3>
							<Gremium zustaendigkeit={beispiel.zustaendigkeit} />
						</div>
						<p class="text-zinc-600 dark:text-zinc-300 leading-relaxed mb-fib-21">
							{beispiel.beschreibung}
						</p>
						<a
							href={beispiel.link}
							target="_blank"
							rel="noopener noreferrer"
							class="link tap-y inline-flex items-center font-medium"
						>
							{beispiel.quelle}
						</a>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Zurück zu den Themen -->
	<div class="px-fib-21 lg:px-fib-34">
		<a href={resolve('/braunschweig2035#themen')} class="btn btn-secondary btn-lg">
			<Icon name="arrow-left" classes="h-fib-21 w-fib-21" />
			Alle Themen ansehen
		</a>
	</div>

	<!-- MITMACHEN SECTION -->
	<Mitmachen />

	<!-- ABSCHLUSS CTA -->
	<Cta />
</div>
