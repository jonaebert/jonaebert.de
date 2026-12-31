<script lang="ts">
	import { resolve } from '$app/paths';
	import { pageTitle } from '#lib/util/title.js';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { je_cms_base_url, uri } from '#lib/store.js';
	import { FormatDate } from '#lib/util/date.js';
	import Image from '#lib/components/ui/Image.svelte';
	import { coverSrcset, COVER_SIZES, THUMB_SIZES, ogImageSrc } from '#lib/util/cover.js';
	import { postDescription } from '#lib/util/description.js';
	import Renderer from '#lib/components/stripe/Renderer.svelte';
	import type { Author, Media } from '#lib/api/models.js';
	import { Icon, type IconName } from '#lib/components/icons/index.js';
	import SharePanel from '#lib/components/ui/SharePanel.svelte';
	import BubbleBackground from '#lib/components/ui/BubbleBackground.svelte';

	export let data;

	/* -----------------------------
	   Prepare post data
	----------------------------- */
	$: post = data.post;
	$: previousPost = data.previousPost;
	$: nextPost = data.nextPost;

	/* -----------------------------
	   Cover URL
	----------------------------- */
	function getCoverUrl(cover: Media | null | undefined, highresolution: boolean): string | null {
		if (!cover) return null;

		// SVG direkt
		if ((cover.ext === '.svg' || cover.ext === '.avif') && cover.url)
			return je_cms_base_url + cover.url;

		// Formate aus Strapi
		const rel =
			(highresolution && cover.formats?.large?.url) ||
			cover.formats?.medium?.url ||
			cover.formats?.small?.url ||
			cover.formats?.thumbnail?.url ||
			cover.url ||
			null;

		return rel ? (rel.startsWith('http') ? rel : je_cms_base_url + rel) : null;
	}

	// Originalbild für Vorschauen (og:image, JSON-LD); die Anzeige nutzt getCoverUrl
	function metaImage(cover: Media | null | undefined): string | undefined {
		if (!cover?.url) return absoluteUrl(getCoverUrl(cover, false));
		const src = cover.url.startsWith('http') ? cover.url : je_cms_base_url + cover.url;
		return absoluteUrl(ogImageSrc(src));
	}

	function absoluteUrl(u: string | null | undefined): string | undefined {
		if (!u) return undefined;
		return u.startsWith('http') ? u : uri.url.origin + u;
	}

	// Strukturierte Daten (Schema.org Article)
	function jsonLd(obj: unknown): string {
		return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</${'script'}>`;
	}
	$: description = postDescription(post);
	$: articleLd = {
		'@context': 'https://schema.org',
		'@type': 'Article',
		headline: post?.title,
		description,
		image: metaImage(post?.cover),
		datePublished: post?.publishedAt ?? post?.createdAt,
		dateModified: post?.updatedAt,
		mainEntityOfPage: uri.url.href,
		author: { '@type': 'Person', name: post?.author?.name ?? 'Jona Ebert' }
	};

	/* -----------------------------
	 * Blog type helper
	----------------------------- */
	function typeLabel(type?: string) {
		if (type === 'article') return 'Artikel';
		if (type === 'comment') return 'Kommentar';
		return type ? type : 'Beitrag';
	}

	/* -----------------------------
	 * Get author avatar
	----------------------------- */
	function authorAvatarUrl(author: Author | null | undefined): string | null {
		const avatar = author?.avatar;
		if (!avatar) return null;

		const rel =
			avatar.formats?.thumbnail?.url ??
			avatar.formats?.small?.url ??
			avatar.formats?.medium?.url ??
			avatar.url ??
			null;

		if (!rel) return null;
		if (rel.startsWith('http://') || rel.startsWith('https://')) return rel;
		return `${je_cms_base_url}${rel.startsWith('/') ? '' : '/'}${rel}`;
	}

	/* -----------------------------
	   Go back (if possible, otherwise to homepage)
	----------------------------- */
	function goBack() {
		if (history.length > 1) history.back();
		else window.location.href = '/';
	}
</script>

<svelte:head>
	<title>{pageTitle(post?.title)}</title>
	<link rel="canonical" href={uri.url.href} />
	<meta name="description" content={description} />
	<meta property="og:description" content={description} />
	<meta property="og:title" content={post?.title} />
	<meta property="og:type" content="article" />
	<meta property="og:url" content={uri.url.href} />
	{#if post?.cover}
		<meta property="og:image" content={metaImage(post.cover)} />
	{:else}
		<meta property="og:image" content={absoluteUrl('/og/default.jpg')} />
	{/if}
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON-LD mit maskiertem "<" -->
	{@html jsonLd(articleLd)}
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

			<div class="relative flex min-h-[18rem] flex-col gap-fib-21 p-fib-21 pb-fib-89 sm:p-fib-34">
				<!-- TOP ROW -->
				<div class="flex items-start justify-between gap-fib-21">
					<!-- Back -->
					<button
						type="button"
						on:click={goBack}
						class="tap-y inline-flex items-center gap-fib-8 rounded-full border border-white/15 bg-white/10 px-fib-13 py-fib-5 text-fib-16 text-white/90 backdrop-blur-sm transition hover:bg-white/15 hover:text-white hover:cursor-pointer"
					>
						<Icon name="arrow-left" classes="h-4 w-4" />
						<span>Zurück</span>
					</button>

					<!-- Meta Pills -->
					<div class="flex flex-wrap items-center justify-end gap-fib-8 max-w-[60%]">
						<span
							class="inline-flex max-w-full items-center gap-fib-8 rounded-full border border-white/15 bg-white/10 px-fib-13 py-fib-5 text-fib-13 sm:text-fib-16 text-white/90 backdrop-blur-sm"
						>
							<Icon name={post.type as IconName} classes="h-4 w-4 shrink-0" />
							<span>{typeLabel(post?.type as string | undefined)}</span>
						</span>

						{#if post?.author?.name}
							<span
								class="inline-flex max-w-full items-center gap-fib-8 rounded-full border border-white/15 bg-white/10 px-fib-13 py-fib-5 text-fib-13 sm:text-fib-16 text-white/90 backdrop-blur-sm"
							>
								{#if authorAvatarUrl(post.author)}
									<Image
										src={authorAvatarUrl(post.author) ?? ''}
										alt={post.author.name}
										classNames="h-fib-21 w-fib-21 shrink-0 rounded-full object-cover"
										loading="lazy"
									/>
								{/if}
								<span>{post.author.name}</span>
							</span>
						{/if}

						{#if post?.createdAt}
							<span
								class="inline-flex max-w-full items-center gap-fib-8 rounded-full border border-white/15 bg-white/10 px-fib-13 py-fib-5 text-fib-13 sm:text-fib-16 text-white/90 backdrop-blur-sm"
							>
								<Icon name="calendar" classes="h-4 w-4 shrink-0" />
								<span>{FormatDate(post.createdAt, 'date')}</span>
							</span>
						{/if}
					</div>
				</div>

				<!-- BOTTOM CONTENT -->
				<div class="mt-auto max-w-3xl">
					<h1 class="page-title text-white">
						{post?.title}
					</h1>

					{#if post?.description}
						<p class="mt-fib-13 text-fib-16 text-white/90 leading-relaxed">
							{post.description}
						</p>
					{/if}
				</div>
			</div>
		</div>

		<!-- Content -->
		<div
			class="rounded-fib-21 border border-zinc-200/70 dark:border-zinc-800/70 bg-white dark:bg-zinc-950 p-fib-21 sm:p-fib-34"
		>
			<div class="grid gap-fib-34 lg:grid-cols-12 min-w-0">
				<!-- Left column -->
				<div class="lg:col-span-8 min-w-0 space-y-fib-21">
					{#if getCoverUrl(post?.cover, true)}
						<div
							class="overflow-hidden rounded-fib-21 border border-zinc-200/70 dark:border-zinc-800/70"
						>
							<Image
								src={getCoverUrl(post.cover, true) ?? ''}
								srcset={coverSrcset(getCoverUrl(post.cover, true))}
								sizes={COVER_SIZES}
								fetchpriority="high"
								alt={post.cover?.alternativeText ?? ''}
								classNames="w-full h-auto"
								copyright={post?.copyright
									? [
											{
												enabled: true,
												name: post.copyright.label,
												url: post.copyright.url,
												size: 'md'
											}
										]
									: [{ enabled: false, name: '', url: '', size: '' }]}
							/>
						</div>
					{/if}

					{#if post?.blocks?.length}
						<Renderer blocks={post.blocks} />
					{:else}
						<p class="text-zinc-600 dark:text-zinc-400">Kein Inhalt vorhanden.</p>
					{/if}
				</div>

				<!-- Right column (sticky) -->
				<aside class="lg:col-span-4 space-y-fib-21 lg:sticky lg:top-fib-89 self-start">
					<!-- Share -->
					<SharePanel
						url={page.url.href}
						title={post?.title ?? ''}
						text={post?.description ?? ''}
					/>

					<!-- Infos -->
					<div class="box">
						<h2 class="box-title">Infos</h2>

						<dl class="mt-fib-13 space-y-fib-13 text-fib-16">
							{#if post?.updatedAt}
								<div class="flex items-start justify-between gap-fib-21">
									<dt class="text-zinc-600 dark:text-zinc-400 inline-flex items-center gap-fib-8">
										<Icon name="clock" classes="h-4 w-4" />
										<span>Zuletzt aktualisiert</span>
									</dt>
									<dd class="text-right text-zinc-900 dark:text-zinc-100">
										{FormatDate(post.updatedAt, 'date')}
									</dd>
								</div>
							{/if}
						</dl>
					</div>
				</aside>
			</div>
		</div>
	</div>

	<!-- Prev/Next Post -->
	{#if previousPost || nextPost}
		<div class="grid gap-fib-21 pt-fib-21 sm:pt-fib-34 sm:grid-cols-2">
			{#if previousPost && previousPost?.documentId}
				<a
					href={resolve('/blog/[blogslug]', { blogslug: previousPost.documentId! })}
					on:click|preventDefault={() =>
						goto(resolve('/blog/[blogslug]', { blogslug: previousPost.documentId! }))}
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

						{#if getCoverUrl(previousPost.cover, false)}
							{#if previousPost?.copyright !== null}
								<Image
									src={getCoverUrl(previousPost.cover, false)!}
									srcset={coverSrcset(getCoverUrl(previousPost.cover, false))}
									sizes={THUMB_SIZES}
									alt={previousPost.cover?.alternativeText ?? previousPost.title}
									classNames="h-fib-55 w-fib-55 sm:h-fib-55 sm:w-fib-55 rounded-fib-21 object-cover border border-zinc-200/70 dark:border-zinc-800/70"
									loading="lazy"
									copyright={[
										{
											enabled: true,
											name: previousPost.copyright?.label,
											url: previousPost.copyright?.url || '',
											size: 'xs'
										}
									]}
								/>
							{:else}
								<Image
									src={getCoverUrl(previousPost.cover, false)!}
									srcset={coverSrcset(getCoverUrl(previousPost.cover, false))}
									sizes={THUMB_SIZES}
									alt={previousPost.cover?.alternativeText ?? previousPost.title}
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
							<div class="text-fib-13 text-zinc-600 dark:text-zinc-400">Vorheriger Beitrag</div>

							<div
								class="mt-fib-5 font-semibold text-zinc-900 dark:text-zinc-100
							       group-hover:underline
							       min-w-0 wrap-break-word line-clamp-2"
							>
								{previousPost.title}
							</div>

							<div class="mt-fib-5 text-fib-16 text-zinc-600 dark:text-zinc-400">
								{FormatDate(previousPost.createdAt, 'date')}
							</div>
						</div>
					</div>
				</a>
			{:else}
				<div class="hidden sm:block" aria-hidden="true"></div>
			{/if}

			{#if nextPost && nextPost?.documentId}
				<a
					href={resolve('/blog/[blogslug]', { blogslug: nextPost.documentId! })}
					on:click|preventDefault={() =>
						goto(resolve('/blog/[blogslug]', { blogslug: nextPost.documentId! }))}
					class="group rounded-fib-21 border border-zinc-200/70 dark:border-zinc-800/70
				       bg-white dark:bg-zinc-950 p-fib-21 sm:p-fib-21
				       hover:bg-zinc-50 dark:hover:bg-zinc-900/40 transition
				       min-w-0"
				>
					<div class="grid min-w-0 grid-cols-[auto_auto_1fr_auto] items-center gap-fib-13">
						{#if getCoverUrl(nextPost.cover, false)}
							{#if nextPost?.copyright !== null}
								<Image
									src={getCoverUrl(nextPost.cover, false)!}
									srcset={coverSrcset(getCoverUrl(nextPost.cover, false))}
									sizes={THUMB_SIZES}
									alt={nextPost.cover?.alternativeText ?? nextPost.title}
									classNames="h-fib-55 w-fib-55 sm:h-fib-55 sm:w-fib-55 rounded-fib-21 object-cover border border-zinc-200/70 dark:border-zinc-800/70"
									loading="lazy"
									copyright={[
										{
											enabled: true,
											name: nextPost.copyright?.label,
											url: nextPost.copyright?.url || '',
											size: 'xs'
										}
									]}
								/>
							{:else}
								<Image
									src={getCoverUrl(nextPost.cover, false)!}
									srcset={coverSrcset(getCoverUrl(nextPost.cover, false))}
									sizes={THUMB_SIZES}
									alt={nextPost.cover?.alternativeText ?? nextPost.title}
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
							<div class="text-fib-13 text-zinc-600 dark:text-zinc-400">Nächster Beitrag</div>

							<div
								class="mt-fib-5 font-semibold text-zinc-900 dark:text-zinc-100
							       group-hover:underline
							       min-w-0 wrap-break-word line-clamp-2"
							>
								{nextPost.title}
							</div>

							<div class="mt-fib-5 text-fib-16 text-zinc-600 dark:text-zinc-400">
								{FormatDate(nextPost.createdAt, 'date')}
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
