<script lang="ts">
	import { resolve } from '$app/paths';
	import Mitmachen from '#lib/components/ui/braunschweig2035/Mitmachen.svelte';
	import Cta from '#lib/components/ui/braunschweig2035/Cta.svelte';
	import Hero from '#lib/components/ui/braunschweig2035/Hero.svelte';
	import Gremium from '#lib/components/ui/braunschweig2035/Gremium.svelte';
	import Icon from '#lib/components/icons/Icon.svelte';
	import type { IconName } from '#lib/components/icons/index.js';

	const slogan = 'Lebenswerte Quartiere für alle';

	// Positionen orientiert am Kommunalwahlprogramm 2026 von BÜNDNIS 90/DIE GRÜNEN Braunschweig
	const themenbereiche: {
		titel: string;
		beschreibung: string;
		icon: IconName;
		zustaendigkeit: 'rat' | 'stadtbezirksrat' | 'beides';
	}[] = [
		{
			titel: 'Bezahlbar wohnen',
			beschreibung:
				'Wohnraum ist kein Renditeobjekt. Ich setze mich dafür ein, dass die Quote von 30 % für bezahlbaren Wohnraum im ganzen Stadtgebiet gilt und die Nibelungen-Wohnbau als städtische Wohnungsgesellschaft barrierefreien und altersgerechten Wohnraum schafft. Mit Mietspiegel, Mietberatung und einer Zweckentfremdungssatzung gegen Dauerleerstand halten wir Mieten stabil.',
			icon: 'pin',
			zustaendigkeit: 'rat'
		},
		{
			titel: 'Gemeinsam und generationenübergreifend wohnen',
			beschreibung:
				'Genossenschaften, Mehrgenerationenhäuser und gemeinwohlorientierte Wohnprojekte brauchen Raum, im Bestand wie im Neubau. Wohnheime, Azubi- und Studierendenwohnen sollen gemeinsam mit Hochschulen, Klinikum und städtischen Gesellschaften entstehen. Barrierefreies Wohnen gehört stärker in die Baugebietsentwicklung.',
			icon: 'star',
			zustaendigkeit: 'rat'
		},
		{
			titel: 'Flächen sparen, Boden sichern',
			beschreibung:
				'Freiflächen und landwirtschaftliche Böden sind wichtig für Klimaresilienz und Versorgung. Deshalb gilt: Innen- vor Außenentwicklung. Neue Quartiere müssen von Anfang an gut angebunden sein, mit starkem ÖPNV, Kitas, Nahversorgung und Grünflächen. Mit dem Braunschweiger Baulandmodell und einer klugen Flächenvorratspolitik macht sich die Stadt unabhängiger von privaten Investoren.',
			icon: 'earth',
			zustaendigkeit: 'rat'
		},
		{
			titel: 'Entsiegeln für kühlere Quartiere',
			beschreibung:
				'Versiegelte Flächen heizen die Stadt auf und verschärfen Starkregen. Ich möchte mit einem Entsiegelungskataster eine Entsiegelungsoffensive starten, Bäume pflanzen und Frischluftschneisen erhalten. Braunschweig soll in der Bilanz mehr entsiegeln als neu versiegeln.',
			icon: 'sun',
			zustaendigkeit: 'beides'
		},
		{
			titel: 'Mehr Grün vor der Haustür',
			beschreibung:
				'Pocket-Parks, Tiny-Forests, begrünte Innenhöfe und bepflanzte Baumscheiben machen aus grauen Restflächen lebendige Orte. Dach- und Fassadenbegrünung wollen wir bei Neubauten, Sanierungen und im Bestand stärker fördern, mit städtischen Gebäuden als Vorbild. Das Schwammstadt-Prinzip schützt zusätzlich vor Starkregen.',
			icon: 'lightning',
			zustaendigkeit: 'beides'
		},
		{
			titel: 'Öffentlicher Raum für alle',
			beschreibung:
				'Der öffentliche Raum ist unser gemeinsames Wohnzimmer: sauber, barrierefrei und einladend, ohne verdrängende Gestaltung. Dazu gehören Verkehrsberuhigung, mehr Bänke und Schatten, ein Konzept gegen Vermüllung sowie gut ausgestattete Spiel- und Jugendplätze, auch als Pop-up-Spielplätze in unterversorgten Quartieren.',
			icon: 'meet',
			zustaendigkeit: 'beides'
		},
		{
			titel: 'Nachhaltig bauen und sanieren',
			beschreibung:
				'Sanierung und Umnutzung gehen vor Neubau. Wo gebaut wird, setzen wir auf flächensparende Bauweisen, wiederverwendbare und klimaarme Baustoffe sowie auf Modul- und serielles Bauen. Eigentümer*innen sollen durch gute Beratung zu Sanierung, Photovoltaik und neuen Heizungen unterstützt werden, ohne dass Mieten dadurch aus dem Ruder laufen.',
			icon: 'check',
			zustaendigkeit: 'rat'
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
			titel: 'Pocket-Park Kannengießerstraße',
			beschreibung:
				'Aus dem ehemaligen Parkplatz in der Innenstadt wird Braunschweigs erster Pocket-Park: Der Asphalt wird entfernt, sechs neue Klimabäume, Rasen- und Staudenflächen, ein Wasserspiel und ein Trinkbrunnen entstehen. Erster Spatenstich war am 20. September 2024. Ein gutes Vorbild für weitere Entsiegelung im Quartier.',
			link: 'https://www.braunschweig.de/politik_verwaltung/ob/textarchiv/textarchiv-2024/653_Spatenstich_PocketPark200924.pdf',
			quelle: 'Pressemitteilung der Stadt Braunschweig',
			zustaendigkeit: 'beides'
		},
		{
			titel: 'wohnvision – Baulandmodell Braunschweig',
			beschreibung:
				'Das Baulandmodell der Stadt legt fest, dass bei neuem Wohnbaurecht 30 % sozialer Wohnungsbau und 10 % mittleres Preissegment entstehen sollen. Genau diese Quote möchte ich im ganzen Stadtgebiet konsequent angewendet sehen.',
			link: 'https://braunschweig.de/leben/wohnen_energie_abfall/wohnen/wohnvision-baulandmodell-braunschweig/medien/flyer_wohnvision.pdf',
			quelle: 'Flyer der Stadt Braunschweig',
			zustaendigkeit: 'rat'
		}
	];
</script>

<div class="space-y-5">
	<!-- HERO SECTION -->
	<Hero {slogan} />

	<!-- Themenbereiche -->
	<section class="my-12 px-4 sm:px-6 lg:px-8 space-y-8">
		<p class="max-w-3xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
			Braunschweig soll eine Stadt der kurzen Wege sein, in der alle Generationen gut und bezahlbar
			wohnen und sich draußen gern aufhalten. Mehr Grün, weniger versiegelte Fläche und lebendige
			Nachbarschaften machen unsere Quartiere klimaresilient.
		</p>

		<div class="grid gap-8 md:grid-cols-2">
			{#each themenbereiche as bereich, idx (idx)}
				<div class="reveal card-muted p-6">
					<div
						class="w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-4"
					>
						<Icon name={bereich.icon} classes="h-6 w-6" />
					</div>
					<div class="flex flex-wrap items-center gap-2 mb-3">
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
		<div class="space-y-4 pt-4">
			<h2 class="section-title">
				Beispielprojekte in <span class="text-accent">Braunschweig</span>
			</h2>
			<div class="grid gap-8 md:grid-cols-2">
				{#each beispiele as beispiel, idx (idx)}
					<div class="card p-6">
						<div class="flex flex-wrap items-center gap-2 mb-3">
							<h3 class="subsection-title">{beispiel.titel}</h3>
							<Gremium zustaendigkeit={beispiel.zustaendigkeit} />
						</div>
						<p class="text-zinc-600 dark:text-zinc-300 leading-relaxed mb-4">
							{beispiel.beschreibung}
						</p>
						<a
							href={beispiel.link}
							target="_blank"
							rel="noopener noreferrer"
							class="link font-medium"
						>
							{beispiel.quelle}
						</a>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Zurück zu den Themen -->
	<div class="px-4 sm:px-6 lg:px-8">
		<a href={resolve('/braunschweig2035#themen')} class="btn btn-secondary btn-lg">
			<Icon name="arrow-left" classes="h-5 w-5" />
			Alle Themen ansehen
		</a>
	</div>

	<!-- MITMACHEN SECTION -->
	<Mitmachen />

	<!-- ABSCHLUSS CTA -->
	<Cta />
</div>
