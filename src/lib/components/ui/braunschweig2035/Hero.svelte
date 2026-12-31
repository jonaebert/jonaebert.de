<script lang="ts">
	import { resolve } from '$app/paths';
	// Seitenkopf der Braunschweig-2035-Seiten im Standarddesign (Ubuntu Sans, Tanne/Klee/Grashalm).
	// Wie der Kopfbereich der Startseite: Tanne mit Eck-Kreisen, die nie unter Text oder Foto liegen.
	import { je_cms_base_url, name, pronouns } from '#lib/store.js';
	import Image from '#lib/components/ui/Image.svelte';
	import { coverSrcset } from '#lib/util/cover.js';
	import { page } from '$app/state';
	import BubbleBackground from '#lib/components/ui/BubbleBackground.svelte';

	// Überschrift der Seite; Standard ist der Seitentitel der Übersicht
	export let slogan: string = '';

	// Bildnachweis kommt aus dem Layout der Braunschweig-2035-Seiten
	const portraitCopyright = page.data.portraitCopyright as
		Promise<{ label: string; url: string | null } | null> | undefined;
</script>

<section
	class="relative overflow-hidden rounded-fib-21 border border-zinc-200/70 bg-tanne p-fib-21 pb-fib-144 text-white sm:p-fib-34 lg:pb-fib-34 dark:border-zinc-800/70"
>
	<BubbleBackground ground="tanne" drift />

	<div class="relative grid items-center gap-fib-34 lg:grid-cols-2">
		<div class="space-y-fib-21">
			<p class="text-fib-13 tracking-wider text-white/70 uppercase">Braunschweig 2035</p>

			<h1 class="text-fib-34 font-bold tracking-tight text-balance">
				{#if slogan.trim() === ''}
					Braunschweig <span class="text-grashalm">zukunftsfähig</span> gestalten
				{:else}
					{slogan}
				{/if}
			</h1>

			<p class="max-w-xl text-fib-16 sm:text-fib-21 leading-relaxed text-white/85">
				Ich bin im Rat der Stadt und im Stadtbezirksrat und setze mich dort für Klimaschutz, soziale
				Gerechtigkeit und eine klimaresiliente Stadt ein, in der alle gut leben können.
			</p>

			<div class="grid grid-cols-1 gap-fib-13 pt-fib-8 sm:flex sm:flex-wrap">
				<a
					href={resolve('/braunschweig2035#themen')}
					class="btn btn-lg bg-grashalm text-tanne-deep hover:bg-grashalm/85 sm:w-auto"
				>
					Meine Themen
				</a>
				<a
					href={resolve('/braunschweig2035#mitmachen')}
					class="btn btn-lg text-white ring-1 ring-white/40 ring-inset hover:bg-white/10 sm:w-auto"
				>
					Mitmachen
				</a>
			</div>
		</div>

		<div class="flex flex-col items-center gap-fib-13">
			<div
				class="size-fib-144 shrink-0 overflow-hidden rounded-full bg-sand ring-4 ring-sand/90 sm:size-fib-233"
			>
				<Image
					src={`${je_cms_base_url}/uploads/Jona_Hoch_29e9ec7fc4.avif`}
					srcset={coverSrcset(`${je_cms_base_url}/uploads/Jona_Hoch_29e9ec7fc4.avif`)}
					sizes="(min-width: 1024px) 240px, (min-width: 640px) 208px, 160px"
					alt="Portrait {name}"
					classNames="size-full object-cover object-[50%_15%]"
				/>
			</div>
			{#await portraitCopyright then c}
				{#if c}
					<p class="text-fib-13 text-white/70">
						Foto:
						{#if c.url}<a href={c.url} rel="external" class="underline underline-offset-2">
								{c.label}
							</a>{:else}{c.label}{/if}
					</p>
				{/if}
			{/await}
			<p class="text-center">
				<span class="font-bold text-grashalm">{name}</span>
				<span class="text-fib-16 text-white/80"> ({pronouns})</span>
			</p>
		</div>
	</div>
</section>
