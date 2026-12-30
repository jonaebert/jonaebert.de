<script lang="ts">
	import { je_cms_base_url, name, pronouns, tagline } from '#lib/store.js';
	import SocialIcons from '#lib/components/ui/SocialIcons.svelte';
	import Image from '#lib/components/ui/Image.svelte';
	import BubbleBackground from '#lib/components/ui/BubbleBackground.svelte';
	import Wahlbereiche from '#lib/components/ui/Wahlbereiche.svelte';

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
		<svg
			class="pointer-events-none absolute inset-0 h-full w-full text-white/15"
			viewBox="0 0 400 400"
			preserveAspectRatio="xMidYMid slice"
			fill="none"
			stroke="currentColor"
			stroke-width="0.8"
			aria-hidden="true"
		>
			<ellipse cx="300" cy="120" rx="40" ry="26" />
			<ellipse cx="300" cy="120" rx="80" ry="54" />
			<ellipse cx="300" cy="120" rx="125" ry="86" />
			<ellipse cx="300" cy="120" rx="175" ry="120" />
			<ellipse cx="300" cy="120" rx="230" ry="160" />
		</svg>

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
						class="btn btn-lg bg-white text-tanne hover:bg-sand sm:w-auto"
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
		<div class="mt-3 max-w-2xl">
			<Wahlbereiche />
		</div>
	</div>
</section>

<!-- CV -->
{#if headings && items}
	<section class="card mt-5 p-4 sm:p-6 lg:p-8">
		<header class="max-w-3xl">
			<h2 class="section-title">
				{headings.main}
			</h2>
			<p class="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
				Verantwortung übernehmen. Wandel gestalten. Zukunft ermöglichen.
			</p>
		</header>

		<div class="mt-6 sm:mt-8 grid gap-10 sm:gap-12">
			{#each headings.sections as section}
				<section id={`cv-${section.key}`} class="scroll-mt-24">
					<div>
						<h3 class="subsection-title">
							{section.title}
						</h3>

						{#if section.key !== 'skills'}
							{@const list = items[section.key] ?? []}

							<ul class="relative mt-6 space-y-6" style="--timeline-gap: 1.5rem;">
								{#each list as item, i}
									{@const vd = valDate(item?.start, item?.end)}
									{@const isLast = i === list.length - 1}

									<li class="relative">
										<div class="grid grid-cols-1 sm:grid-cols-[2.5rem_1fr] gap-3 sm:gap-4">
											<div class="relative min-h-12 sm:min-h-0">
												{#if !isLast}
													<div
														class="absolute left-4 sm:left-5 w-px bg-zinc-200 dark:bg-zinc-800"
														style="top: calc(0.25rem + 18px); height: calc(100% + var(--timeline-gap));"
													></div>
												{/if}
												<div
													class="absolute left-4 top-1 sm:left-5 sm:top-2 -translate-x-1/2 rounded-full bg-white dark:bg-zinc-950 ring-4 sm:ring-6 ring-white dark:ring-zinc-950 border border-zinc-200/70 dark:border-zinc-800/70 hover:scale-110 ease-in-out transition-transform duration-300"
												>
													<div
														class="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-zinc-50 dark:bg-zinc-900 grid place-items-center overflow-hidden"
													>
														{#if item.link}
															<a
																href={item.link}
																target="_blank"
																rel="noreferrer"
																class="grid place-items-center h-full w-full"
															>
																<Image
																	classNames="h-7 w-7 sm:h-8 sm:w-8 rounded-full"
																	src={`/about_logos/${item.image}`}
																	alt={`Logo von ${item.company}`}
																/>
															</a>
														{:else}
															<div class="grid place-items-center h-full w-full">
																<Image
																	classNames="h-7 w-7 sm:h-8 sm:w-8 rounded-full"
																	src={`/about_logos/${item.image}`}
																	alt={`Logo von ${item.company}`}
																/>
															</div>
														{/if}
													</div>
												</div>
											</div>

											<!-- Card column -->
											<div
												class="rounded-2xl border border-zinc-200/70 dark:border-zinc-800/70 bg-white/70 dark:bg-zinc-900/35 backdrop-blur-sm p-4 sm:p-5"
											>
												<div
													class="flex flex-col sm:flex-row sm:flex-wrap items-start sm:justify-between gap-3"
												>
													<div class="min-w-0">
														<div class="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
															{item.title}
														</div>
														<div class="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
															{#if item.link}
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
																<span class="h-2 w-2 rounded-full bg-accent"></span>
																Aktuell
															</span>
														{/if}
													</div>
												</div>

												{#if item.description}
													<ul
														class="list-disc pl-5 text-sm text-zinc-700 dark:text-zinc-300 space-y-1"
													>
														{#each item.description as desc}
															<li>{desc}</li>
														{/each}
													</ul>
												{/if}
											</div>
										</div>
									</li>
								{/each}
							</ul>
						{:else}
							<!-- Skills (modern cards) -->
							<div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
								{#each items[section.key] ?? [] as item}
									<div
										class="rounded-2xl border border-zinc-200/70 dark:border-zinc-800/70 bg-white/70 dark:bg-zinc-900/35 backdrop-blur-sm p-4 sm:p-5 w-full max-w-full min-w-0 mx-0"
									>
										<div
											class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 min-w-0"
										>
											<div>
												<div class="text-lg font-semibold text-zinc-950 dark:text-zinc-100">
													{item.category}
												</div>
												<div class="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
													Schwerpunkte, Tools & Sprachen
												</div>
											</div>
										</div>

										{#if item.subcategories}
											<div class="mt-5 grid gap-5">
												{#each item.subcategories as subcategory}
													<div
														class="rounded-xl border border-zinc-200/70 dark:border-zinc-800/70 bg-zinc-50 dark:bg-zinc-900/40 p-4"
													>
														<div class="text-sm font-medium text-zinc-800 dark:text-zinc-200">
															{subcategory.title}
														</div>
														<div class="mt-3 flex flex-wrap gap-2">
															{#each subcategory.skills ?? [] as skill}
																<span class={chipClasses('neutral')}>{skill}</span>
															{/each}
														</div>
													</div>
												{/each}
											</div>
										{:else}
											<div class="mt-5 flex flex-wrap gap-2">
												{#each item.skills ?? [] as skill}
													<span class={chipClasses('neutral')}>{skill}</span>
												{/each}
											</div>
										{/if}
									</div>
								{/each}
							</div>
						{/if}
					</div>
				</section>
			{/each}
		</div>
	</section>
{/if}
