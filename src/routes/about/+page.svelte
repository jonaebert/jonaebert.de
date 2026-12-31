<script lang="ts">
	import { resolve } from '$app/paths';
	import { je_cms_base_url, name, pronouns, tagline } from '#lib/store.js';
	import SocialIcons from '#lib/components/ui/SocialIcons.svelte';
	import Image from '#lib/components/ui/Image.svelte';
	import { coverSrcset } from '#lib/util/cover.js';
	import BubbleBackground from '#lib/components/ui/BubbleBackground.svelte';
	import BezirksKarte from '#lib/components/home/BezirksKarte.svelte';

	export let data;
	const { portraitCopyright } = data;

	const props = data?.cv;
	const headings = props?.headings;
	type CvItem = {
		title?: string;
		company?: string;
		start?: string;
		end?: string;
		description?: string[];
		skills?: string[];
		link?: string;
		image?: string;
		category?: string;
		subcategories?: { title?: string; skills?: string[] }[];
	};
	const items = props?.items as Record<string, CvItem[]> | undefined;
	const now = new Date();
	const nowYM = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

	function fmtMonthYear(ym?: string | null) {
		if (!ym) return '';
		const [y, m] = ym.split('-').map(Number);
		const d = new Date(y, (m ?? 1) - 1, 1);
		return d.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
	}

	function valDate(start?: string | null, end?: string | null) {
		const s = start?.trim() ? start : null;
		const e = end?.trim() ? end : null;

		let label = '—';
		let active = false;

		if (s && e) {
			label = `${fmtMonthYear(s)} – ${fmtMonthYear(e)}`;
		} else if (s && !e) {
			active = s <= nowYM;
			label = `${active ? 'seit' : 'ab'} ${fmtMonthYear(s)}`;
		}

		return { label, active };
	}

	// Helper function for label/tags
	function chipClasses(variant: 'neutral' | 'accent' = 'neutral') {
		return variant === 'accent'
			? 'inline-flex items-center gap-fib-8 text-fib-13 px-fib-8 py-fib-5 rounded-full bg-accent/10 text-accent border border-accent/30'
			: 'inline-flex items-center text-fib-13 px-fib-8 py-fib-5 rounded-full border border-zinc-200/70 dark:border-zinc-800/70 text-zinc-700 dark:text-zinc-300 bg-white/60 dark:bg-zinc-950/20';
	}
</script>

<section class="grid grid-cols-1 gap-fib-21">
	<!-- HERO: Tanne mit Höhenlinien und Eck-Kreisen wie auf der Startseite, ohne Video -->
	<div
		class="relative overflow-hidden rounded-fib-21 border border-zinc-200/70 bg-tanne p-fib-21 text-white sm:p-fib-34 dark:border-zinc-800/70"
	>
		<BubbleBackground ground="tanne" drift />

		<div
			class="relative flex flex-col gap-fib-21 pb-fib-144 lg:flex-row-reverse lg:items-start lg:justify-between lg:gap-fib-34 lg:pb-fib-89"
		>
			<div class="flex shrink-0 flex-col items-start gap-fib-8 lg:mr-fib-21 lg:items-center">
				<div
					class="block size-fib-89 shrink-0 overflow-hidden rounded-full bg-sand ring-4 ring-sand/90 sm:size-fib-144 lg:size-fib-233"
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
			</div>

			<div class="flex min-w-0 flex-col gap-fib-21 lg:max-w-2xl">
				<div class="eyebrow-on-image w-fit">
					<span class="eyebrow-dot"></span>
					<span>{tagline}</span>
				</div>

				<div>
					<h1
						class="text-fib-34 font-extrabold tracking-tight text-balance uppercase sm:text-fib-55"
					>
						{name}
					</h1>
					<p class="mt-fib-8 text-fib-21 font-medium text-sand">{pronouns}</p>
				</div>

				<div class="max-w-xl">
					<h2 class="text-fib-21 font-medium tracking-tight">
						Politik für Klima, Umwelt und Mobilität
					</h2>
					<p class="mt-fib-13 leading-relaxed text-white/85">
						Ich setze mich für eine Stadt ein, die dem Klimawandel entschlossen begegnet und
						Lebensqualität für alle sichert. Klimaschutz, der Schutz unserer Umwelt und eine
						nachhaltige Mobilität gehören für mich untrennbar zusammen.
					</p>
					<p class="mt-fib-13 leading-relaxed text-white/85">
						In Braunschweig heißt das: weniger Emissionen, mehr Raum für Menschen und eine
						Verkehrspolitik, die fair, sicher und zukunftsfähig ist.
					</p>
				</div>

				<div class="grid grid-cols-1 gap-fib-13 sm:flex sm:flex-wrap">
					<a
						href={resolve('/braunschweig2035')}
						class="btn btn-lg bg-grashalm text-tanne-deep hover:bg-grashalm/85 sm:w-auto"
					>
						Braunschweig 2035
					</a>
					<a
						href={resolve('/contact')}
						class="btn btn-lg text-white ring-1 ring-white/40 ring-inset hover:bg-white/10 sm:w-auto"
					>
						Kontakt
					</a>
				</div>

				<div class="w-fit text-white">
					<SocialIcons onTanne />
				</div>

				<dl class="grid grid-cols-1 gap-fib-13 sm:grid-cols-3">
					{#each [['Fokus', 'Klima · Umwelt · Mobilität'], ['Ebene', 'Braunschweig · Kommune'], ['Ansatz', 'fair · sicher · zukunftsfähig']] as [label, value], idx (idx)}
						<div class="rounded-fib-21 border border-white/15 bg-white/5 p-fib-13">
							<dt class="text-fib-13 text-white/70">{label}</dt>
							<dd class="mt-fib-5 text-fib-16 font-semibold">{value}</dd>
						</div>
					{/each}
				</dl>
			</div>
		</div>
	</div>

	<div class="card p-fib-13 sm:p-fib-21 lg:p-fib-34">
		<p class="eyebrow">Kommunalpolitik</p>
		<h3 class="subsection-title mt-fib-13" id="bezirke-title">Meine Bezirke</h3>
		<div class="mt-fib-13 max-w-3xl">
			<BezirksKarte />
		</div>
	</div>
</section>

<!-- CV: je Abschnitt ein Tanne-Band mit Eck-Kreis, darunter schlichte Karten -->
{#if headings && items}
	<section class="mt-fib-34" aria-labelledby="cv-title">
		<header class="max-w-3xl">
			<h2 id="cv-title" class="section-title">
				{headings.main}
			</h2>
			<p class="mt-fib-8 text-fib-16 text-zinc-600 dark:text-zinc-400">
				Verantwortung übernehmen. Wandel gestalten. Zukunft ermöglichen.
			</p>
		</header>

		<nav aria-label="Abschnitte des Lebenslaufs" class="mt-fib-21 flex flex-wrap gap-fib-8">
			{#each headings.sections as section, idx (idx)}
				<a
					href={`#cv-${section.key}`}
					class="tap-y inline-flex items-center rounded-full border border-zinc-200/70 bg-white px-fib-13 py-fib-5 text-fib-16 text-tanne transition hover:bg-tanne hover:text-white dark:border-zinc-800/70 dark:bg-zinc-900/35 dark:text-accent dark:hover:text-white"
				>
					{section.title}
				</a>
			{/each}
		</nav>

		<div class="mt-fib-34 grid gap-fib-34 overflow-x-clip">
			{#each headings.sections as section, idx (idx)}
				<section id={`cv-${section.key}`} class="scroll-mt-24">
					<h3
						class="reveal relative overflow-hidden rounded-fib-21 bg-tanne px-fib-21 py-fib-13 text-fib-21 font-semibold text-white"
					>
						<span
							class="pointer-events-none absolute -top-fib-21 -right-fib-21 size-fib-89 rounded-full bg-grashalm/80"
							aria-hidden="true"
						></span>
						<span class="relative">{section.title}</span>
					</h3>

					{#if section.key !== 'skills'}
						{@const list = items[section.key] ?? []}

						<ul class="mt-fib-13 grid gap-fib-13">
							{#each list as item, i (i)}
								{@const vd = valDate(item?.start, item?.end)}

								<li class="reveal fly flex gap-fib-13">
									<!-- Faden: gestrichelte Linie in Klee verbindet die Logos der Stationen -->
									<div class="relative w-fib-34 shrink-0">
										{#if i < list.length - 1}
											<span
												class="absolute top-fib-34 -bottom-fib-13 left-1/2 w-0 -translate-x-1/2 border-l-2 border-dashed border-klee"
												aria-hidden="true"
											></span>
										{/if}
										<div
											class="relative grid size-fib-34 pointer-coarse:size-12 place-items-center overflow-hidden rounded-full border border-zinc-200/70 bg-white dark:border-zinc-800/70 dark:bg-zinc-900"
										>
											{#if item.link}
												<a
													href={item.link}
													target="_blank"
													rel="noreferrer external"
													class="grid h-full w-full place-items-center"
													aria-label={`${item.company ?? item.title} (öffnet in neuem Tab)`}
												>
													<Image
														classNames="h-fib-34 w-fib-34 rounded-full"
														src={`/about_logos/${item.image}`}
														alt={`Logo von ${item.company ?? item.title}`}
													/>
												</a>
											{:else}
												<Image
													classNames="h-fib-34 w-fib-34 rounded-full"
													src={`/about_logos/${item.image}`}
													alt={`Logo von ${item.company ?? item.title}`}
												/>
											{/if}
										</div>
									</div>

									<div
										class="min-w-0 flex-1 rounded-fib-21 border border-zinc-200/70 bg-white p-fib-13 sm:p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/35"
									>
										<div
											class="flex flex-col gap-fib-8 sm:flex-row sm:items-start sm:justify-between"
										>
											<div class="min-w-0">
												<div class="font-semibold text-zinc-950 dark:text-zinc-100">
													{item.title}
												</div>
												<div class="mt-fib-2 text-fib-16 text-zinc-600 dark:text-zinc-400">
													{#if item.link && item.company}
														<a
															href={item.link}
															target="_blank"
															rel="noreferrer external"
															class="hover:underline"
														>
															{item.company}
														</a>
													{:else}
														{item.company}
													{/if}
												</div>
											</div>

											<div class="flex flex-wrap items-center gap-fib-8 sm:justify-end">
												<span class={chipClasses('neutral')}>{vd.label}</span>
												{#if vd.active}
													<span class={chipClasses('accent')}>
														<span class="h-fib-8 w-fib-8 rounded-full bg-grashalm"></span>
														Aktuell
													</span>
												{/if}
											</div>
										</div>

										{#if item.description}
											<ul
												class="mt-fib-13 list-disc space-y-fib-5 pl-fib-21 text-fib-16 text-zinc-700 dark:text-zinc-300"
											>
												{#each item.description as desc, idx (idx)}
													<li>{desc}</li>
												{/each}
											</ul>
										{/if}
									</div>
								</li>
							{/each}
						</ul>
					{:else}
						<div class="mt-fib-13 grid gap-fib-13 sm:grid-cols-2">
							{#each items[section.key] ?? [] as item, idx (idx)}
								<div
									class="reveal fly min-w-0 rounded-fib-21 border border-zinc-200/70 bg-white p-fib-13 sm:p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/35"
								>
									<div class="font-semibold text-zinc-950 dark:text-zinc-100">
										{item.category}
									</div>
									<div class="mt-fib-2 text-fib-16 text-zinc-600 dark:text-zinc-400">
										Schwerpunkte, Tools & Sprachen
									</div>

									{#if item.subcategories}
										<div class="mt-fib-13 grid gap-fib-13">
											{#each item.subcategories as subcategory, idx (idx)}
												<div>
													<div class="text-fib-16 font-medium text-zinc-800 dark:text-zinc-200">
														{subcategory.title}
													</div>
													<div class="mt-fib-8 flex flex-wrap gap-fib-8">
														{#each subcategory.skills ?? [] as skill, idx (idx)}
															<span class={chipClasses('neutral')}>{skill}</span>
														{/each}
													</div>
												</div>
											{/each}
										</div>
									{:else}
										<div class="mt-fib-13 flex flex-wrap gap-fib-8">
											{#each item.skills ?? [] as skill, idx (idx)}
												<span class={chipClasses('neutral')}>{skill}</span>
											{/each}
										</div>
									{/if}
								</div>
							{/each}
						</div>
					{/if}
				</section>
			{/each}
		</div>
	</section>
{/if}
