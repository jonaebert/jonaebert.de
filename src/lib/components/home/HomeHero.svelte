<script lang="ts">
	import { resolve } from '$app/paths';
	// Kopfbereich der Startseite (Neugestaltung 12/2026): Name groß auf Tanne, Höhenlinien und
	// Eck-Kreise, dazu das runde Portrait. Kreise liegen nie unter Text, Buttons oder dem Foto:
	// unten bleibt Platz frei (pb-40), das Portrait sitzt oben.
	import { je_cms_base_url, name, pronouns, tagline } from '#lib/store.js';
	import BubbleBackground from '#lib/components/ui/BubbleBackground.svelte';
	import SocialIcons from '#lib/components/ui/SocialIcons.svelte';
	import Image from '#lib/components/ui/Image.svelte';
	import { coverSrcset } from '#lib/util/cover.js';

	export let portraitCopyright: Promise<{ label: string; url: string | null } | null> | null = null;
</script>

<section
	class="relative overflow-hidden rounded-2xl border border-zinc-200/70 bg-tanne text-white dark:border-zinc-800/70"
>
	<BubbleBackground ground="tanne" drift />

	<div
		class="relative flex flex-col gap-6 p-6 pb-32 sm:p-10 sm:pb-40 lg:flex-row-reverse lg:items-start lg:justify-between lg:gap-10 lg:pb-24"
	>
		<div class="flex shrink-0 flex-col items-start gap-2 lg:mr-6 lg:items-center">
			<a
				href={resolve('/about')}
				class="block size-28 shrink-0 overflow-hidden rounded-full bg-sand ring-4 ring-sand/90 transition-transform duration-500 hover:scale-105 motion-reduce:transition-none sm:size-36 lg:size-60"
				aria-label="Über {name}"
			>
				<Image
					src={`${je_cms_base_url}/uploads/Jona_Hoch_29e9ec7fc4.avif`}
					srcset={coverSrcset(`${je_cms_base_url}/uploads/Jona_Hoch_29e9ec7fc4.avif`)}
					sizes="(min-width: 1024px) 240px, (min-width: 640px) 144px, 112px"
					alt="Portrait von {name}"
					classNames="size-full object-cover object-[50%_15%]"
					loading="eager"
					fetchpriority="high"
				/>
			</a>
			{#await portraitCopyright then c}
				{#if c}
					<p class="text-xs text-white/70">
						Foto:
						{#if c.url}<a href={c.url} rel="external" class="underline underline-offset-2">
								{c.label}
							</a>{:else}{c.label}{/if}
					</p>
				{/if}
			{/await}
		</div>

		<div class="min-w-0 lg:max-w-2xl">
			<div class="eyebrow-on-image">
				<span class="eyebrow-dot"></span>
				<span>{tagline}</span>
			</div>

			<h1 class="mt-4 text-5xl font-extrabold tracking-tight text-balance uppercase sm:text-6xl">
				{name}
			</h1>
			<p class="mt-2 text-lg font-medium text-sand sm:text-xl">
				{pronouns} · Rat und Stadtbezirksrat Braunschweig
			</p>

			<p class="mt-5 max-w-xl leading-relaxed text-white/85">
				Ich setze mich für eine Kommunalpolitik ein, die ökologische Verantwortung und soziale
				Gerechtigkeit zusammen denkt – für eine lebenswerte Stadt, gemeinsam mit den Menschen vor
				Ort.
			</p>

			<div class="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
				<a
					href={resolve('/about')}
					class="btn btn-lg col-span-2 bg-grashalm text-tanne-deep hover:bg-grashalm/85 sm:w-auto"
				>
					Über mich
				</a>
				<a
					href={resolve('/braunschweig2035')}
					class="btn btn-lg px-3 text-white ring-1 ring-white/40 ring-inset hover:bg-white/10 sm:w-auto sm:px-6"
				>
					Braunschweig 2035
				</a>
				<a
					href={resolve('/contact')}
					class="btn btn-lg px-3 text-white ring-1 ring-white/40 ring-inset hover:bg-white/10 sm:w-auto sm:px-6"
				>
					Kontakt
				</a>
			</div>

			<div class="mt-6 hidden w-fit text-white sm:block">
				<SocialIcons onTanne />
			</div>
		</div>
	</div>
</section>
