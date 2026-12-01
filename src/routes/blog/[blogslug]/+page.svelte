<script lang="ts">
	import { pageTitle } from '#lib/util/title.js';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { je_cms_base_url, uri } from '#lib/store.js';
	import { FormatDate } from '#lib/util/date.js';
	import Image from '#lib/components/ui/Image.svelte';
	import Copyright from '#lib/components/ui/Copyright.svelte';
	import Renderer from '#lib/components/stripe/Renderer.svelte';
	import { Icon } from '#lib/components/icons/index.js';
	import SharePanel from '#lib/components/ui/SharePanel.svelte';
	import BubbleBackground from '#lib/components/ui/BubbleBackground.svelte';

	export let data;
	let { post, previousPost, nextPost } = data;

	/* -----------------------------
	   Prepare post data
	----------------------------- */
	$: {
		post = data.post;
		previousPost = data.previousPost;
		nextPost = data.nextPost;
	}

	/* -----------------------------
	   Cover URL
	----------------------------- */
	function getCoverUrl(cover: any, highresolution: boolean): string | null {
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

	/* -----------------------------
	   Root Element (für Copyright-Portal)
	----------------------------- */
	let rootEl: HTMLDivElement | null = null;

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
	function authorAvatarUrl(author: any): string | null {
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
	<meta property="og:title" content={post?.title} />
	{#if post?.cover}
		<meta property="og:image" content={getCoverUrl(post.cover, false) ?? undefined} />
	{/if}
</svelte:head>

<section class="container py-10 sm:py-14">
	<div class="max-w-5xl mx-auto space-y-6">
		<!-- HEADER / HERO -->
		<div
			class="relative overflow-hidden rounded-2xl border border-zinc-200/70 dark:border-zinc-800/70"
		>
			{#if getCoverUrl(post?.cover, true)}
				<div
					class="absolute inset-0 bg-cover bg-center"
					style="background-image: url({getCoverUrl(post.cover, true)});"
					bind:this={rootEl}
				>
					{#if post?.copyright !== null}
						<Copyright
							copyright={[
								{
									enabled: true,
									name: post.copyright.label,
									url: post.copyright.url,
									size: 'sm'
								}
							]}
							{rootEl}
						/>
					{/if}
				</div>
				<div class="absolute inset-0 bg-zinc-950/45 dark:bg-zinc-950/55" aria-hidden="true"></div>
			{:else}
				<div
					class="absolute inset-0 bg-linear-to-b from-zinc-50 to-white dark:from-zinc-950 dark:to-zinc-950"
				></div>
			{/if}

			<BubbleBackground preset="section" />

			<div class="relative flex min-h-[18rem] flex-col p-6 sm:p-8 gap-6">
				<!-- TOP ROW -->
				<div class="flex items-start justify-between gap-4">
					<!-- Back -->
					<button
						type="button"
						on:click={goBack}
						class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm text-white/90 backdrop-blur-sm transition hover:bg-white/15 hover:text-white hover:cursor-pointer"
					>
						<Icon name="arrow-left" classes="h-4 w-4" />
						<span>Zurück</span>
					</button>

					<!-- Meta Pills -->
					<div class="flex flex-wrap items-center justify-end gap-2 max-w-[60%]">
						<span
							class="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs sm:text-sm text-white/90 backdrop-blur-sm"
						>
							<Icon name={post.type} classes="h-4 w-4 shrink-0" />
							<span>{typeLabel(post?.type)}</span>
						</span>

						{#if post?.author?.name}
							<span
								class="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs sm:text-sm text-white/90 backdrop-blur-sm"
							>
								{#if authorAvatarUrl(post.author)}
									<Image
										src={authorAvatarUrl(post.author)}
										alt={post.author.name}
										classNames="h-5 w-5 shrink-0 rounded-full object-cover"
										loading="lazy"
									/>
								{/if}
								<span>{post.author.name}</span>
							</span>
						{/if}

						{#if post?.createdAt}
							<span
								class="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs sm:text-sm text-white/90 backdrop-blur-sm"
							>
								<Icon name="calendar" classes="h-4 w-4 shrink-0" />
								<span>{FormatDate(post.createdAt, 'date')}</span>
							</span>
						{/if}
					</div>
				</div>

				<!-- BOTTOM CONTENT -->
				<div class="mt-auto max-w-3xl">
					<h1 class="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white">
						{post?.title}
					</h1>

					{#if post?.description}
						<p class="mt-3 text-sm sm:text-base text-white/90 leading-relaxed">
							{post.description}
						</p>
					{/if}
				</div>
			</div>
		</div>

		<!-- Content -->
		<div
			class="rounded-2xl border border-zinc-200/70 dark:border-zinc-800/70 bg-white dark:bg-zinc-950 p-6 sm:p-8"
		>
			<div class="grid gap-8 lg:grid-cols-12 min-w-0">
				<!-- Left column -->
				<div class="lg:col-span-8 min-w-0 space-y-6">
					{#if post?.blocks?.length}
						<Renderer blocks={post.blocks} />
					{:else}
						<p class="text-zinc-600 dark:text-zinc-400">Kein Inhalt vorhanden.</p>
					{/if}
				</div>

				<!-- Right column (sticky) -->
				<aside class="lg:col-span-4 space-y-4 lg:sticky lg:top-24 self-start">
					<!-- Share -->
					<SharePanel
						url={page.url.href}
						title={post?.title ?? ''}
						text={post?.description ?? ''}
					/>

					<!-- Infos -->
					<div
						class="rounded-xl border border-zinc-200/70 dark:border-zinc-800/70 bg-white dark:bg-zinc-950 p-4"
					>
						<h2 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Infos</h2>

						<dl class="mt-3 space-y-3 text-sm">
							{#if post?.updatedAt}
								<div class="flex items-start justify-between gap-4">
									<div class="text-zinc-600 dark:text-zinc-400 inline-flex items-center gap-2">
										<Icon name="clock" classes="h-4 w-4" />
										<span>Zuletzt aktualisiert</span>
									</div>
									<div class="text-right text-zinc-900 dark:text-zinc-100">
										{FormatDate(post.updatedAt, 'date')}
									</div>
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
		<div class="grid gap-4 pt-6 sm:pt-8 sm:grid-cols-2">
			{#if previousPost && previousPost?.documentId}
				<a
					href={`/blog/${previousPost.documentId}`}
					on:click|preventDefault={() => goto(`/blog/${previousPost.documentId}`)}
					class="group rounded-2xl border border-zinc-200/70 dark:border-zinc-800/70
				       bg-white dark:bg-zinc-950 p-4 sm:p-5
				       hover:bg-zinc-50 dark:hover:bg-zinc-900/40 transition
				       min-w-0"
				>
					<div class="grid min-w-0 grid-cols-[auto_auto_1fr] items-center gap-3">
						<Icon
							name="arrow-left"
							classes="h-5 w-5 shrink-0 text-zinc-500 dark:text-zinc-400
						         group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition"
						/>

						{#if getCoverUrl(previousPost.cover, false)}
							{#if previousPost?.copyright !== null}
								<Image
									src={getCoverUrl(previousPost.cover, false)!}
									alt={previousPost.cover?.alternativeText ?? previousPost.title}
									classNames="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl object-cover border border-zinc-200/70 dark:border-zinc-800/70"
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
									alt={previousPost.cover?.alternativeText ?? previousPost.title}
									classNames="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl object-cover border border-zinc-200/70 dark:border-zinc-800/70"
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
							<div class="text-xs text-zinc-500 dark:text-zinc-400">Vorheriger Beitrag</div>

							<div
								class="mt-1 font-semibold text-zinc-900 dark:text-zinc-100
							       group-hover:underline
							       min-w-0 wrap-break-word line-clamp-2"
							>
								{previousPost.title}
							</div>

							<div class="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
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
					href={`/blog/${nextPost.documentId}`}
					on:click|preventDefault={() => goto(`/blog/${nextPost.documentId}`)}
					class="group rounded-2xl border border-zinc-200/70 dark:border-zinc-800/70
				       bg-white dark:bg-zinc-950 p-4 sm:p-5
				       hover:bg-zinc-50 dark:hover:bg-zinc-900/40 transition
				       min-w-0"
				>
					<div class="grid min-w-0 grid-cols-[auto_auto_1fr_auto] items-center gap-3">
						{#if getCoverUrl(nextPost.cover, false)}
							{#if nextPost?.copyright !== null}
								<Image
									src={getCoverUrl(nextPost.cover, false)!}
									alt={nextPost.cover?.alternativeText ?? nextPost.title}
									classNames="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl object-cover border border-zinc-200/70 dark:border-zinc-800/70"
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
									alt={nextPost.cover?.alternativeText ?? nextPost.title}
									classNames="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl object-cover border border-zinc-200/70 dark:border-zinc-800/70"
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
							<div class="text-xs text-zinc-500 dark:text-zinc-400">Nächster Beitrag</div>

							<div
								class="mt-1 font-semibold text-zinc-900 dark:text-zinc-100
							       group-hover:underline
							       min-w-0 wrap-break-word line-clamp-2"
							>
								{nextPost.title}
							</div>

							<div class="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
								{FormatDate(nextPost.createdAt, 'date')}
							</div>
						</div>

						<Icon
							name="arrow-right"
							classes="h-5 w-5 shrink-0 text-zinc-500 dark:text-zinc-400
						         group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition"
						/>
					</div>
				</a>
			{/if}
		</div>
	{/if}
</section>
