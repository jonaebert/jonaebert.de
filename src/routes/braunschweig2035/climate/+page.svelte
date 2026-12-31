<script lang="ts">
	import { resolve } from '$app/paths';
	import Mitmachen from '#lib/components/ui/braunschweig2035/Mitmachen.svelte';
	import Cta from '#lib/components/ui/braunschweig2035/Cta.svelte';
	import Hero from '#lib/components/ui/braunschweig2035/Hero.svelte';
	import { je_cms_base_url } from '#lib/store.js';
	import Gremium from '#lib/components/ui/braunschweig2035/Gremium.svelte';
	import Icon from '#lib/components/icons/Icon.svelte';
	import Image from '#lib/components/ui/Image.svelte';
	import { coverSrcset } from '#lib/util/cover.js';

	// Hier könntest du dynamische Daten laden, z. B. aus Strapi
	const slogan = 'Klimaneutrales Braunschweig – Jetzt handeln!';

	// Themenbereiche (könnten später aus Strapi geladen werden)
	const themenbereiche = [
		{
			titel: 'Energieeffizienz in Gebäuden',
			beschreibung:
				'Ich setze mich für eine Sanierungsoffensive ein, um den Energieverbrauch in öffentlichen und privaten Gebäuden zu reduzieren. Die Stadt Braunschweig soll Eigentümer*innen mit Beratungsangeboten dabei unterstützen, ihre Häuser klimafreundlich zu modernisieren. Die „Grüne Hausnummer” stellt einen zusätzlichen Anreiz für besonders energieeffiziente Gebäude dar.',
			bild: 'Energieeffizienz_in_Gebaeuden_51225f9678.png',
			alt: 'Reihenhaus mit Weinreben an der Außenwand',
			zustaendigkeit: 'rat'
		},
		{
			titel: 'Ausbau erneuerbarer Energien',
			beschreibung:
				'Ich möchte, dass Braunschweig Vorreiter bei der Nutzung von Solar-, Wind- und Geothermie wird. Die Stadt soll Bürgerenergiegenossenschaften unterstützen. Ich setze mich außerdem für mehr Photovoltaikanlagen auf öffentlichen Dächern ein. Die Akzeptanzabgabe soll zu einem großen Teil den Stadtbezirken zugutekommen, um die Akzeptanz zu erhöhen.',
			bild: 'Ausbau_erneuerbare_Energien_63cd48ea06.png',
			alt: 'Solarpanels auf einer Wiese',
			zustaendigkeit: 'rat'
		},
		{
			titel: 'Nachhaltige Mobilität',
			beschreibung:
				'Ich möchte den Ausbau von Radwegen, den öffentlichen Nahverkehr und von Sharing-Angeboten vorantreiben. Ziel ist es, den Autoverkehr zu reduzieren und einen komfortablen und emissionsfreien Verkehr für alle zu ermöglichen. Velorouten sollen die Stadtteile miteinander verbinden und den Umstieg auf das Fahrrad erleichtern. Die vorhandenen Radwege sollen nach dem Braunschweiger Standard saniert und ausgebaut werden, um die Sicherheit zu erhöhen.',
			bild: 'Nachhaltige_Mobilitaet_3541876c82.png',
			alt: 'Fahrradweg in der Stadt',
			zustaendigkeit: 'beides'
		},
		{
			titel: 'Grüne Infrastruktur',
			beschreibung:
				'Mehr Parks, begrünte Dächer und Fassaden sowie urbane Gärten verbessern das Mikroklima und die Lebensqualität. Ich setze mich für eine grüne Stadt ein, die Hitzeinseln reduziert und die Biodiversität fördert. Anhand der guten Umsetzung des Pocket-Parks Kannengießerstraße soll die Umsetzung weiterer Pocket-Parks in Braunschweig geprüft werden.',
			bild: 'Parkanlage_c7a3e96c2d.png',
			alt: 'Park mit Bäumen, Wiese und einer Bank',
			zustaendigkeit: 'beides'
		}
	];
</script>

<div class="space-y-fib-21">
	<!-- HERO SECTION -->
	<Hero {slogan} />

	<!-- Themenbereiche -->
	<section class="my-fib-55 px-fib-13 sm:px-fib-21 lg:px-fib-34 space-y-fib-55">
		{#each themenbereiche as bereich, index (index)}
			<div
				class="reveal card-muted flex flex-col md:flex-row gap-fib-34 items-center p-fib-21"
				class:md:flex-row-reverse={index % 2 === 1}
			>
				<div class="w-full md:w-1/2">
					<Image
						src={`${je_cms_base_url}/uploads/${bereich.bild}`}
						srcset={coverSrcset(`${je_cms_base_url}/uploads/${bereich.bild}`)}
						sizes="(min-width: 1152px) 472px, (min-width: 768px) 50vw, 100vw"
						alt={bereich.alt}
						classNames="rounded-fib-13 object-cover w-full h-fib-233"
					/>
				</div>

				<!-- Text mit Titel + Badge -->
				<div class="w-full md:w-1/2">
					<div class="flex items-center gap-fib-8 mb-fib-13">
						<h2 class="section-title">
							{bereich.titel}
						</h2>
						<Gremium zustaendigkeit={bereich.zustaendigkeit} />
					</div>
					<p class="text-zinc-600 dark:text-zinc-300 leading-relaxed">
						{bereich.beschreibung}
					</p>
				</div>
			</div>
		{/each}
	</section>

	<!-- Zurück zu den Themen -->
	<div class="px-fib-13 sm:px-fib-21 lg:px-fib-34">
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
