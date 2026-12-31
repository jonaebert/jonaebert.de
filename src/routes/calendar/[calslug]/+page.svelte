<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { pageTitle } from '#lib/util/title.js';
	import { je_cms_base_url, uri, img_alte_waage } from '#lib/store.js';
	import { goto } from '$app/navigation';
	import { FormatDate } from '#lib/util/date.js';
	import { Icon, type IconName } from '#lib/components/icons/index.js';
	import Image from '#lib/components/ui/Image.svelte';
	import { coverSrcset, COVER_SIZES, THUMB_SIZES, ogImageSrc } from '#lib/util/cover.js';
	import { eventDescription } from '#lib/util/description.js';
	import BubbleBackground from '#lib/components/ui/BubbleBackground.svelte';
	import sanitizeHtml from 'sanitize-html';
	import type { Media } from '#lib/api/models.js';

	export let data;
	let { event, previousEvent, nextEvent } = data;
	$: sanitizedDescription = sanitizeHtml(String(event?.description ?? ''), {
		allowedTags: ['b', 'i', 'em', 'strong', 'a', 'p', 'br'],
		allowedAttributes: {
			a: ['href', 'target', 'rel']
		},
		transformTags: {
			a: sanitizeHtml.simpleTransform('a', { rel: 'noopener noreferrer' }, true)
		}
	});

	/* -----------------------------
	   Event Daten aufbereiten
	----------------------------- */
	let badge: ReturnType<typeof stateBadge>;

	$: {
		const rawEvent = data.event;
		previousEvent = data.previousEvent;
		nextEvent = data.nextEvent;

		event = {
			...rawEvent,
			start: FormatDate(rawEvent.start, ''),
			end: FormatDate(rawEvent.end, ''),
			startDate: FormatDate(rawEvent.start, 'date'),
			endDate: FormatDate(rawEvent.end, 'date'),
			startTime: FormatDate(rawEvent.start, 'time'),
			endTime: FormatDate(rawEvent.end, 'time'),
			startYear: FormatDate(rawEvent.start, 'year')
		};

		badge = stateBadge(event.state);
	}

	function absoluteUrl(u: string | null | undefined): string | undefined {
		if (!u) return undefined;
		return u.startsWith('http') ? u : uri.url.origin + u;
	}

	// Originalbild für Vorschauen (og:image, JSON-LD); die Anzeige nutzt getCoverUrl
	function metaImage(cover: Media | null | undefined): string | undefined {
		if (!cover) return undefined;
		if (!cover.url) return absoluteUrl(getCoverUrl(cover, false));
		const src = cover.url.startsWith('http') ? cover.url : je_cms_base_url + cover.url;
		return absoluteUrl(ogImageSrc(src));
	}

	// Strukturierte Daten (Schema.org Event)
	function jsonLd(obj: unknown): string {
		return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</${'script'}>`;
	}
	$: description = eventDescription(data.event);
	$: eventLd = {
		'@context': 'https://schema.org',
		'@type': 'Event',
		name: data.event.subject,
		description,
		startDate: data.event.start,
		endDate: data.event.end,
		eventStatus:
			data.event.state === 'cancelled'
				? 'https://schema.org/EventCancelled'
				: 'https://schema.org/EventScheduled',
		eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
		location: data.event.location ? { '@type': 'Place', name: data.event.location } : undefined,
		image: metaImage(event.cover) ?? absoluteUrl('/og/default.jpg'),
		url: uri.url.href,
		organizer: { '@type': 'Person', name: 'Jona Ebert' }
	};

	/* -----------------------------
	   Cover Bild
	----------------------------- */
	function getCoverUrl(cover: Media | null | undefined, highresolution: boolean): string {
		if (!cover) return img_alte_waage;

		if ((cover.ext === '.svg' || cover.ext === '.avif') && cover.url)
			return je_cms_base_url + cover.url;

		if (cover.formats?.thumbnail?.url) {
			if (highresolution && cover.formats?.large?.url) {
				return je_cms_base_url + cover.formats.large.url;
			}
			return je_cms_base_url + cover.formats.thumbnail.url;
		}

		return img_alte_waage;
	}

	/* -----------------------------
	   Status Badge
	----------------------------- */
	function stateBadge(state?: string | null): {
		label: string;
		class: string;
		iconName?: IconName;
	} {
		const base =
			'inline-flex max-w-full items-center gap-fib-5 text-fib-13 px-fib-8 py-fib-5 rounded-full border';

		switch (state) {
			case 'confirmed':
				return {
					label: 'Hier kannst du mich treffen',
					iconName: 'meet',
					class: `${base} bg-sand text-tanne border-sand
					        dark:bg-tanne/70 dark:text-sand dark:border-tanne`
				};
			case 'tentative':
				return {
					label: 'Terminempfehlung',
					iconName: 'star',
					class: `${base} bg-amber-50 text-amber-700 border-amber-200
					        dark:bg-amber-950/30 dark:text-amber-200 dark:border-amber-900/60`
				};
			case 'cancelled':
				return {
					label: 'Abgesagt',
					iconName: 'x',
					class: `${base} bg-rose-50 text-rose-700 border-rose-200
					        dark:bg-rose-950/30 dark:text-rose-200 dark:border-rose-900/60`
				};
			default:
				return {
					label: state ?? 'Status offen',
					iconName: 'info',
					class: `${base} bg-zinc-50 text-zinc-700 border-zinc-200
					        dark:bg-zinc-900/40 dark:text-zinc-300 dark:border-zinc-800`
				};
		}
	}

	/* -----------------------------
	   ICS Download
	----------------------------- */
	async function downloadICS() {
		const response = await fetch(`/calendar/${encodeURIComponent(event.documentId!)}/ics`);
		if (!response.ok) return;

		const blob = await response.blob();
		const url = window.URL.createObjectURL(blob);

		const a = document.createElement('a');
		a.href = url;
		a.download = `${event.subject}_${event.startYear}.ics`;
		a.click();

		window.URL.revokeObjectURL(url);
	}

	/* -----------------------------
	   Go back (if possible, otherwise to homepage)
	----------------------------- */
	function goBack() {
		if (history.length > 1) {
			history.back();
		} else {
			window.location.href = '/';
		}
	}
</script>

<svelte:head>
	<title>{pageTitle(event.subject)}</title>
	<link rel="canonical" href={uri.url.href} />
	<meta name="description" content={description} />
	<meta property="og:description" content={description} />
	<meta property="og:title" content={event.subject} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={uri.url.href} />
	{#if event.cover}
		<meta property="og:image" content={metaImage(event.cover)} />
	{:else}
		<meta property="og:image" content={absoluteUrl('/og/default.jpg')} />
	{/if}
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON-LD mit maskiertem "<" -->
	{@html jsonLd(eventLd)}
</svelte:head>

<section>
	<div class="space-y-fib-21">
		<!-- HEADER / HERO -->
		<div
			class="relative overflow-hidden rounded-fib-21 border border-zinc-200/70 dark:border-zinc-800/70"
		>
			<div class="absolute inset-0 bg-tanne" aria-hidden="true"></div>
			<!-- Eck-Kreise nur auf Tanne, nie auf Fotos -->
			{#key page.url.pathname}
				<BubbleBackground ground="tanne" drift />
			{/key}

			<div
				class="relative z-10 flex min-h-[18rem] flex-col gap-fib-21 p-fib-21 pb-fib-89 sm:p-fib-34"
			>
				<div
					class="flex flex-col items-start gap-fib-21 sm:flex-row sm:items-start sm:justify-between"
				>
					<button
						type="button"
						on:click={goBack}
						class="tap-y inline-flex items-center gap-fib-8 rounded-full border border-white/15 bg-white/10 px-fib-13 py-fib-5 text-fib-16 text-white/90 backdrop-blur-sm transition hover:bg-white/15 hover:text-white hover:cursor-pointer"
					>
						<Icon name="arrow-left" classes="h-4 w-4" />
						<span>Zurück</span>
					</button>

					<div class="flex w-full flex-wrap gap-fib-8 sm:w-auto sm:justify-end">
						<span class={badge.class}>
							{#if badge.iconName}
								<Icon name={badge.iconName} classes="h-4 w-4" />
							{/if}
							{badge.label}
						</span>

						<span
							class="inline-flex max-w-full items-center gap-fib-8 rounded-full border border-white/15 bg-white/10 px-fib-13 py-fib-5 text-fib-13 sm:text-fib-16 text-white/90 backdrop-blur-sm"
						>
							<Icon name="calendar" classes="h-4 w-4 shrink-0" />
							<span class="min-w-0 wrap-break-word">
								{event.startDate}{#if event.endDate && event.endDate !== event.startDate}
									– {event.endDate}{/if}
							</span>
						</span>

						{#if event.datetype !== 'date'}
							<span
								class="inline-flex max-w-full items-center gap-fib-8 rounded-full border border-white/15 bg-white/10 px-fib-13 py-fib-5 text-fib-13 sm:text-fib-16 text-white/90 backdrop-blur-sm"
							>
								<Icon name="clock" classes="h-4 w-4 shrink-0" />
								<span class="min-w-0 wrap-break-word">{event.startTime} – {event.endTime} Uhr</span>
							</span>
						{/if}

						{#if event.location}
							<span
								class="inline-flex max-w-full items-center gap-fib-8 rounded-full border border-white/15 bg-white/10 px-fib-13 py-fib-5 text-fib-13 sm:text-fib-16 text-white/90 backdrop-blur-sm"
							>
								<Icon name="pin" classes="h-4 w-4 shrink-0" />
								<span class="min-w-0 wrap-break-word truncate">{event.location}</span>
							</span>
						{/if}
					</div>
				</div>

				<div class="mt-auto max-w-3xl">
					<h1 class="page-title text-white">
						{event.subject}
					</h1>
				</div>
			</div>
		</div>

		<!-- Content -->
		<div
			class="rounded-fib-21 border border-zinc-200/70 dark:border-zinc-800/70 bg-white dark:bg-zinc-950 p-fib-21 sm:p-fib-34"
		>
			<div class="grid gap-fib-34 lg:grid-cols-12">
				<div class="lg:col-span-8 space-y-fib-21">
					<!-- Event image -->
					{#if event.cover}
						<div
							class="overflow-hidden rounded-fib-21 border border-zinc-200/70 dark:border-zinc-800/70"
						>
							{#if event.copyright !== null}
								<Image
									src={getCoverUrl(event.cover, true)}
									srcset={coverSrcset(getCoverUrl(event.cover, true))}
									sizes={COVER_SIZES}
									fetchpriority="high"
									alt={event.cover.alternativeText}
									classNames="w-full h-auto"
									copyright={[
										{
											enabled: true,
											name: event.copyright?.label,
											url: event.copyright?.url,
											size: 'md'
										}
									]}
								/>
							{:else}
								<Image
									src={getCoverUrl(event.cover, true)}
									srcset={coverSrcset(getCoverUrl(event.cover, true))}
									sizes={COVER_SIZES}
									fetchpriority="high"
									alt={event.cover.alternativeText}
									classNames="w-full h-auto"
									copyright={[{ enabled: false, name: '', url: '', size: '' }]}
								/>
							{/if}
						</div>
					{/if}

					{#if event.description}
						<div class="prose prose-zinc dark:prose-invert max-w-none">
							<!-- eslint-disable-next-line svelte/no-at-html-tags -- Beschreibung wird mit sanitize-html bereinigt -->
							{@html sanitizedDescription}
						</div>
					{:else}
						<p class="text-zinc-600 dark:text-zinc-400">Keine Beschreibung vorhanden.</p>
					{/if}
				</div>

				<!-- Right column -->
				<div class="lg:col-span-4 space-y-fib-21 lg:sticky lg:top-fib-89 self-start">
					<!-- Actions -->
					<div class="box">
						<h2 class="box-title">Aktionen</h2>

						<div class="mt-fib-13 grid gap-fib-13">
							{#if event.externalEventURL}
								<button
									class="btn btn-primary w-full py-fib-8"
									on:click={() => window.open(event.externalEventURL as string, '_blank')}
								>
									<Icon name="link" classes="h-4 w-4" />
									<span>Zur Veranstaltungsseite</span>
								</button>
							{/if}

							{#if event.documentId}
								<button class="btn btn-secondary w-full py-fib-8" on:click={downloadICS}>
									<Icon name="calendar" classes="h-4 w-4" />
									<span>Zum Kalender hinzufügen</span>
								</button>
							{/if}

							{#if !event.externalEventURL && !event.documentId}
								<p class="text-fib-16 text-zinc-600 dark:text-zinc-400">
									Keine Aktionen verfügbar.
								</p>
							{/if}
						</div>
					</div>

					<!-- Details -->
					<div class="box">
						<h2 class="box-title">Details</h2>

						<dl class="mt-fib-13 space-y-fib-13 text-fib-16">
							<div
								class="flex flex-col items-start gap-fib-21 sm:flex-row sm:items-start sm:justify-between"
							>
								<dt class="text-zinc-600 dark:text-zinc-400 inline-flex items-center gap-fib-8">
									<Icon name="calendar" classes="h-4 w-4" />
									<span>Datum</span>
								</dt>
								<dd class="text-right text-zinc-900 dark:text-zinc-100">
									{event.startDate}
									{#if event.endDate && event.endDate !== event.startDate}
										<br />
										<span class="text-zinc-600 dark:text-zinc-400">bis</span>
										{event.endDate}
									{/if}
								</dd>
							</div>

							{#if event.datetype !== 'date'}
								<div
									class="flex flex-col items-start gap-fib-21 sm:flex-row sm:items-start sm:justify-between"
								>
									<dt class="text-zinc-600 dark:text-zinc-400 inline-flex items-center gap-fib-8">
										<Icon name="clock" classes="h-4 w-4" />
										<span>Uhrzeit</span>
									</dt>
									<dd class="text-right text-zinc-900 dark:text-zinc-100">
										{event.startTime} – {event.endTime} Uhr
									</dd>
								</div>
							{:else}
								<div
									class="flex flex-col items-start gap-fib-21 sm:flex-row sm:items-start sm:justify-between"
								>
									<dt class="text-zinc-600 dark:text-zinc-400 inline-flex items-center gap-fib-8">
										<Icon name="clock" classes="h-4 w-4" />
										<span>Uhrzeit</span>
									</dt>
									<dd class="text-right text-zinc-900 dark:text-zinc-100">Ganztägig</dd>
								</div>
							{/if}

							{#if event.location}
								<div
									class="flex flex-col items-start gap-fib-21 sm:flex-row sm:items-start sm:justify-between"
								>
									<dt class="text-zinc-600 dark:text-zinc-400 inline-flex items-center gap-fib-8">
										<Icon name="pin" classes="h-4 w-4" />
										<span>Ort</span>
									</dt>
									<dd class="text-right text-zinc-900 dark:text-zinc-100">
										{event.location}
									</dd>
								</div>
							{/if}
						</dl>
					</div>
				</div>
			</div>
		</div>
	</div>

	{#if previousEvent || nextEvent}
		<div class="grid gap-fib-21 pt-fib-21 sm:pt-fib-34 sm:grid-cols-2">
			{#if previousEvent && previousEvent?.documentId}
				<a
					href={resolve('/calendar/[calslug]', { calslug: previousEvent.documentId! })}
					on:click|preventDefault={() =>
						goto(resolve('/calendar/[calslug]', { calslug: previousEvent.documentId! }))}
					class="group rounded-fib-21 border border-zinc-200/70 dark:border-zinc-800/70
				       bg-white dark:bg-zinc-950 p-fib-21 sm:p-fib-21
				       hover:bg-zinc-50 dark:hover:bg-zinc-900/40 transition
				       min-w-0"
				>
					<div class="grid min-w-0 grid-cols-[auto_auto_1fr] items-center gap-fib-13">
						<Icon
							name="arrow-left"
							classes="h-fib-21 w-fib-21 shrink-0 text-zinc-600 dark:text-zinc-400
						         group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition"
						/>

						{#if getCoverUrl(previousEvent.cover, false)}
							{#if previousEvent?.copyright !== null}
								<Image
									src={getCoverUrl(previousEvent.cover, false)!}
									srcset={coverSrcset(getCoverUrl(previousEvent.cover, false))}
									sizes={THUMB_SIZES}
									alt={previousEvent.cover?.alternativeText ?? previousEvent.subject}
									classNames="h-fib-55 w-fib-55 sm:h-fib-55 sm:w-fib-55 rounded-fib-21 object-cover border border-zinc-200/70 dark:border-zinc-800/70"
									loading="lazy"
									copyright={[
										{
											enabled: true,
											name: previousEvent.copyright?.label,
											url: previousEvent.copyright?.url || '',
											size: 'xs'
										}
									]}
								/>
							{:else}
								<Image
									src={getCoverUrl(previousEvent.cover, false)!}
									srcset={coverSrcset(getCoverUrl(previousEvent.cover, false))}
									sizes={THUMB_SIZES}
									alt={previousEvent.cover?.alternativeText ?? previousEvent.subject}
									classNames="h-fib-55 w-fib-55 sm:h-fib-55 sm:w-fib-55 rounded-fib-21 object-cover border border-zinc-200/70 dark:border-zinc-800/70"
									loading="lazy"
									copyright={[
										{
											enabled: false,
											name: '',
											url: '',
											size: ''
										}
									]}
								/>
							{/if}
						{/if}

						<div class="min-w-0">
							<div class="text-fib-13 text-zinc-600 dark:text-zinc-400">Vorheriger Termin</div>

							<div
								class="mt-fib-5 font-semibold text-zinc-900 dark:text-zinc-100
							       group-hover:underline
							       min-w-0 wrap-break-word line-clamp-2"
							>
								{previousEvent.subject}
							</div>

							<div class="mt-fib-5 text-fib-16 text-zinc-600 dark:text-zinc-400">
								{FormatDate(previousEvent.start, 'date')}
							</div>
						</div>
					</div>
				</a>
			{:else}
				<div class="hidden sm:block" aria-hidden="true"></div>
			{/if}

			{#if nextEvent && nextEvent?.documentId}
				<a
					href={resolve('/calendar/[calslug]', { calslug: nextEvent.documentId! })}
					on:click|preventDefault={() =>
						goto(resolve('/calendar/[calslug]', { calslug: nextEvent.documentId! }))}
					class="group rounded-fib-21 border border-zinc-200/70 dark:border-zinc-800/70
				       bg-white dark:bg-zinc-950 p-fib-21 sm:p-fib-21
				       hover:bg-zinc-50 dark:hover:bg-zinc-900/40 transition
				       min-w-0"
				>
					<div class="grid min-w-0 grid-cols-[auto_auto_1fr_auto] items-center gap-fib-13">
						{#if getCoverUrl(nextEvent.cover, false)}
							{#if nextEvent?.copyright !== null}
								<Image
									src={getCoverUrl(nextEvent.cover, false)!}
									srcset={coverSrcset(getCoverUrl(nextEvent.cover, false))}
									sizes={THUMB_SIZES}
									alt={nextEvent.cover?.alternativeText ?? nextEvent.subject}
									classNames="h-fib-55 w-fib-55 sm:h-fib-55 sm:w-fib-55 rounded-fib-21 object-cover border border-zinc-200/70 dark:border-zinc-800/70"
									loading="lazy"
									copyright={[
										{
											enabled: true,
											name: nextEvent.copyright?.label,
											url: nextEvent.copyright?.url || '',
											size: 'xs'
										}
									]}
								/>
							{:else}
								<Image
									src={getCoverUrl(nextEvent.cover, false)!}
									srcset={coverSrcset(getCoverUrl(nextEvent.cover, false))}
									sizes={THUMB_SIZES}
									alt={nextEvent.cover?.alternativeText ?? nextEvent.subject}
									classNames="h-fib-55 w-fib-55 sm:h-fib-55 sm:w-fib-55 rounded-fib-21 object-cover border border-zinc-200/70 dark:border-zinc-800/70"
									loading="lazy"
									copyright={[
										{
											enabled: false,
											name: '',
											url: '',
											size: ''
										}
									]}
								/>
							{/if}
						{/if}

						<div class="min-w-0">
							<div class="text-fib-13 text-zinc-600 dark:text-zinc-400">Nächster Termin</div>

							<div
								class="mt-fib-5 font-semibold text-zinc-900 dark:text-zinc-100
							       group-hover:underline
							       min-w-0 wrap-break-word line-clamp-2"
							>
								{nextEvent.subject}
							</div>

							<div class="mt-fib-5 text-fib-16 text-zinc-600 dark:text-zinc-400">
								{FormatDate(nextEvent.start, 'date')}
							</div>
						</div>

						<Icon
							name="arrow-right"
							classes="h-fib-21 w-fib-21 shrink-0 text-zinc-600 dark:text-zinc-400
						         group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition"
						/>
					</div>
				</a>
			{/if}
		</div>
	{/if}
</section>
