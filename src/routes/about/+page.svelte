<script lang="ts">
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
	const items = props?.items as Record<string, any[]> | undefined;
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

	// Helper to check if two ISO date strings are on the same day
	function sameDay(aIso?: string | null, bIso?: string | null): boolean {
		if (!aIso || !bIso) return false;
		const a = new Date(aIso);
		const b = new Date(bIso);
		return (
			a.getFullYear() === b.getFullYear() &&
			a.getMonth() === b.getMonth() &&
			a.getDate() === b.getDate()
		);
	}

	// Helper to check if two Date objects are on the same day (local time)
	function isSameDayLocal(a: Date, b: Date): boolean {
		return (
			a.getFullYear() === b.getFullYear() &&
			a.getMonth() === b.getMonth() &&
			a.getDate() === b.getDate()
		);
	}

	// Helper to check if an event is today
	function isTodayEvent(startIso?: string | null, endIso?: string | null): boolean {
		if (!startIso) return false;
		const now = new Date();
		const start = new Date(startIso);
		const end = endIso ? new Date(endIso) : null;
		return isSameDayLocal(start, now) || (end ? isSameDayLocal(end, now) : false);
	}

	// Helper to check if an event is live now
	function isLiveNow(startIso?: string | null, endIso?: string | null): boolean {
		if (!startIso) return false;
		const now = new Date();
		const start = new Date(startIso);
		const end = endIso ? new Date(endIso) : new Date(start.getTime() + 90 * 60 * 1000);
		return now >= start && now <= end;
	}

	// Helper function for label/tags
	function chipClasses(variant: 'neutral' | 'accent' = 'neutral') {
		return variant === 'accent'
			? 'inline-flex items-center gap-2 text-xs px-2.5 py-1 rounded-full bg-accent/10 text-accent border border-accent/30'
			: 'inline-flex items-center text-xs px-2.5 py-1 rounded-full border border-zinc-200/70 dark:border-zinc-800/70 text-zinc-700 dark:text-zinc-300 bg-white/60 dark:bg-zinc-950/20';
	}
</script>

<section class="grid grid-cols-1 gap-5">
	<!-- HERO: Tanne mit Höhenlinien und Eck-Kreisen wie auf der Startseite, ohne Video -->
	<div
		class="relative overflow-hidden rounded-2xl border border-zinc-200/70 bg-tanne p-6 text-white sm:p-10 dark:border-zinc-800/70"
	>
		<BubbleBackground ground="tanne" />

		<div
			class="relative flex flex-col gap-6 pb-32 sm:pb-36 lg:flex-row-reverse lg:items-start lg:justify-between lg:gap-10 lg:pb-24"
		>
			<div class="flex shrink-0 flex-col items-start gap-2 lg:mr-6 lg:items-center">
				<div
					class="block size-28 shrink-0 overflow-hidden rounded-full bg-sand ring-4 ring-sand/90 sm:size-36 lg:size-60"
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
						<p class="text-xs text-white/70">
							Foto:
							{#if c.url}<a href={c.url} class="underline underline-offset-2">
									{c.label}
								</a>{:else}{c.label}{/if}
						</p>
					{/if}
				{/await}
			</div>

			<div class="flex min-w-0 flex-col gap-6 lg:max-w-2xl">
				<div class="eyebrow-on-image w-fit">
					<span class="eyebrow-dot"></span>
					<span>{tagline}</span>
				</div>

				<div>
					<h1 class="text-4xl font-extrabold tracking-tight text-balance uppercase sm:text-5xl">
						{name}
					</h1>
					<p class="mt-2 text-lg font-medium text-sand sm:text-xl">{pronouns}</p>
				</div>

				<div class="max-w-xl">
					<h2 class="text-xl font-medium tracking-tight sm:text-2xl">
						Politik für Klima, Umwelt und Mobilität
					</h2>
					<p class="mt-3 leading-relaxed text-white/85">
						Ich setze mich für eine Stadt ein, die dem Klimawandel entschlossen begegnet und
						Lebensqualität für alle sichert. Klimaschutz, der Schutz unserer Umwelt und eine
						nachhaltige Mobilität gehören für mich untrennbar zusammen.
					</p>
					<p class="mt-3 leading-relaxed text-white/85">
						In Braunschweig heißt das: weniger Emissionen, mehr Raum für Menschen und eine
						Verkehrspolitik, die fair, sicher und zukunftsfähig ist.
					</p>
				</div>

				<div class="grid grid-cols-1 gap-3 sm:flex sm:flex-wrap">
					<a
						href="/braunschweig2035"
						class="btn btn-lg bg-grashalm text-tanne-deep hover:bg-grashalm/85 sm:w-auto"
					>
						Braunschweig 2035
					</a>
					<a
						href="/contact"
						class="btn btn-lg text-white ring-1 ring-white/40 ring-inset hover:bg-white/10 sm:w-auto"
					>
						Kontakt
					</a>
				</div>

				<div class="w-fit text-white">
					<SocialIcons onTanne />
				</div>

				<dl class="grid grid-cols-1 gap-3 sm:grid-cols-3">
					{#each [['Fokus', 'Klima · Umwelt · Mobilität'], ['Ebene', 'Braunschweig · Kommune'], ['Ansatz', 'fair · sicher · zukunftsfähig']] as [label, value]}
						<div class="rounded-2xl border border-white/15 bg-white/5 p-4">
							<dt class="text-xs text-white/70">{label}</dt>
							<dd class="mt-1 text-sm font-semibold">{value}</dd>
						</div>
					{/each}
				</dl>
			</div>
		</div>
	</div>

	<div class="card p-4 sm:p-6 lg:p-8">
		<p class="eyebrow">Kommunalpolitik</p>
		<h3 class="subsection-title mt-3" id="bezirke-title">Meine Bezirke</h3>
		<div class="mt-3 max-w-3xl">
			<BezirksKarte />
		</div>
	</div>
</section>

<!-- CV: je Abschnitt ein Tanne-Band mit Eck-Kreis, darunter schlichte Karten -->
{#if headings && items}
	<section class="mt-10" aria-labelledby="cv-title">
		<header class="max-w-3xl">
			<h2 id="cv-title" class="section-title">
				{headings.main}
			</h2>
			<p class="mt-2 text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
				Verantwortung übernehmen. Wandel gestalten. Zukunft ermöglichen.
			</p>
		</header>

		<nav aria-label="Abschnitte des Lebenslaufs" class="mt-5 flex flex-wrap gap-2">
			{#each headings.sections as section}
				<a
					href={`#cv-${section.key}`}
					class="inline-flex items-center rounded-full border border-zinc-200/70 bg-white px-3 py-1.5 text-sm text-tanne transition hover:bg-tanne hover:text-white dark:border-zinc-800/70 dark:bg-zinc-900/35 dark:text-accent dark:hover:text-white"
				>
					{section.title}
				</a>
			{/each}
		</nav>

		<div class="mt-8 grid gap-10">
			{#each headings.sections as section}
				<section id={`cv-${section.key}`} class="scroll-mt-24">
					<h3
						class="relative overflow-hidden rounded-2xl bg-tanne px-5 py-4 text-lg font-semibold text-white sm:px-6"
					>
						<span
							class="pointer-events-none absolute -top-6 -right-6 size-20 rounded-full bg-grashalm/80"
							aria-hidden="true"
						></span>
						<span class="relative">{section.title}</span>
					</h3>

					{#if section.key !== 'skills'}
						{@const list = items[section.key] ?? []}

						<ul class="mt-3 grid gap-3">
							{#each list as item, i}
								{@const vd = valDate(item?.start, item?.end)}

								<li class="flex gap-3 sm:gap-4">
									<!-- Faden: gestrichelte Linie in Klee verbindet die Logos der Stationen -->
									<div class="relative w-11 shrink-0">
										{#if i < list.length - 1}
											<span
												class="absolute top-11 -bottom-3 left-1/2 w-0 -translate-x-1/2 border-l-2 border-dashed border-klee"
												aria-hidden="true"
											></span>
										{/if}
										<div
											class="relative grid size-11 place-items-center overflow-hidden rounded-full border border-zinc-200/70 bg-white dark:border-zinc-800/70 dark:bg-zinc-900"
										>
											{#if item.link}
												<a
													href={item.link}
													target="_blank"
													rel="noreferrer"
													class="grid h-full w-full place-items-center"
													aria-label={`${item.company ?? item.title} (öffnet in neuem Tab)`}
												>
													<Image
														classNames="h-8 w-8 rounded-full"
														src={`/about_logos/${item.image}`}
														alt={`Logo von ${item.company ?? item.title}`}
													/>
												</a>
											{:else}
												<Image
													classNames="h-8 w-8 rounded-full"
													src={`/about_logos/${item.image}`}
													alt={`Logo von ${item.company ?? item.title}`}
												/>
											{/if}
										</div>
									</div>

									<div
										class="min-w-0 flex-1 rounded-2xl border border-zinc-200/70 bg-white p-4 sm:p-5 dark:border-zinc-800/70 dark:bg-zinc-900/35"
									>
										<div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
											<div class="min-w-0">
												<div class="font-semibold text-zinc-950 dark:text-zinc-100">
													{item.title}
												</div>
												<div class="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
													{#if item.link && item.company}
														<a
															href={item.link}
															target="_blank"
															rel="noreferrer"
															class="hover:underline"
														>
															{item.company}
														</a>
													{:else}
														{item.company}
													{/if}
												</div>
											</div>

											<div class="flex flex-wrap items-center gap-2 sm:justify-end">
												<span class={chipClasses('neutral')}>{vd.label}</span>
												{#if vd.active}
													<span class={chipClasses('accent')}>
														<span class="h-2 w-2 rounded-full bg-grashalm"></span>
														Aktuell
													</span>
												{/if}
											</div>
										</div>

										{#if item.description}
											<ul
												class="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300"
											>
												{#each item.description as desc}
													<li>{desc}</li>
												{/each}
											</ul>
										{/if}
									</div>
								</li>
							{/each}
						</ul>
					{:else}
						<div class="mt-3 grid gap-3 sm:grid-cols-2">
							{#each items[section.key] ?? [] as item}
								<div
									class="min-w-0 rounded-2xl border border-zinc-200/70 bg-white p-4 sm:p-5 dark:border-zinc-800/70 dark:bg-zinc-900/35"
								>
									<div class="font-semibold text-zinc-950 dark:text-zinc-100">
										{item.category}
									</div>
									<div class="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
										Schwerpunkte, Tools & Sprachen
									</div>

									{#if item.subcategories}
										<div class="mt-4 grid gap-4">
											{#each item.subcategories as subcategory}
												<div>
													<div class="text-sm font-medium text-zinc-800 dark:text-zinc-200">
														{subcategory.title}
													</div>
													<div class="mt-2 flex flex-wrap gap-2">
														{#each subcategory.skills ?? [] as skill}
															<span class={chipClasses('neutral')}>{skill}</span>
														{/each}
													</div>
												</div>
											{/each}
										</div>
									{:else}
										<div class="mt-4 flex flex-wrap gap-2">
											{#each item.skills ?? [] as skill}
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
