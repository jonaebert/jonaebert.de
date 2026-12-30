<script lang="ts">
	import { resolve } from '$app/paths';
	import Image from '#lib/components/ui/Image.svelte';
	import { coverSrcset } from '#lib/util/cover.js';
	import Icon from '#lib/components/icons/Icon.svelte';
	import type { IconName } from '#lib/components/icons/Icon.svelte';
	import SocialIcons from './SocialIcons.svelte';
	import { je_cms_base_url } from '#lib/store.js';
	import type { PostWithCopyright } from '#lib/api/models.js';
	import Skeleton from 'boneyard-js/svelte';
	import '#lib/bones/index.js';
	import { isThenable } from '#lib/util/pending.js';

	export let posts: PostWithCopyright[] | Promise<PostWithCopyright[]>;
	export let limit: number = 4;

	// Solange die gestreamten Beiträge noch nicht da sind, zeigt boneyard die Bones.
	let loading = isThenable(posts);
	$: track(posts);

	function track(value: unknown) {
		loading = isThenable(value);
		if (isThenable(value))
			value.then(
				() => (loading = false),
				() => (loading = false)
			);
	}

	function coverUrl(item: PostWithCopyright): string | null {
		const cover = item?.cover;
		if (!cover) return null;

		const rel = cover.formats?.small?.url ?? cover.formats?.thumbnail?.url ?? cover.url ?? null;
		if (!rel) return null;
		if (rel.startsWith('http://') || rel.startsWith('https://')) return rel;

		return `${je_cms_base_url}${rel.startsWith('/') ? '' : '/'}${rel}`;
	}
</script>

<Skeleton name="blog-grid" {loading}>
	<section class="grid gap-5 sm:grid-cols-2">
		{#await posts}
			<div class="sm:col-span-2 min-h-64"></div>
		{:then ps}
			{#each ps.slice(0, limit) as post (post.id ?? post.documentId)}
				<a
					href={resolve('/blog/[blogslug]', { blogslug: post.documentId! })}
					class="group block rounded-2xl border border-zinc-200/70 dark:border-zinc-800/70 overflow-hidden bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 hover:dark:bg-zinc-800 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
				>
					{#if coverUrl(post)}
						<div class="relative">
							{#if post.copyright !== null}
								<Image
									src={coverUrl(post)!}
									srcset={coverSrcset(coverUrl(post))}
									sizes="(min-width: 640px) 50vw, 100vw"
									alt={post.cover?.alternativeText ?? post.title ?? 'Blogbild'}
									classNames="block w-full aspect-video object-cover"
									loading="lazy"
									copyright={[
										{
											enabled: true,
											name: post.copyright?.label,
											url: post.copyright?.url || '',
											size: 'xs'
										}
									]}
								/>
							{:else}
								<Image
									src={coverUrl(post)!}
									srcset={coverSrcset(coverUrl(post))}
									sizes="(min-width: 640px) 50vw, 100vw"
									alt={post.cover?.alternativeText ?? post.title ?? 'Blogbild'}
									classNames="block w-full aspect-video object-cover"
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
						</div>
					{/if}

					<div class="p-5">
						<div
							class="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/30"
						>
							<Icon name={post.type as IconName} classes="h-4 w-4" />
							{#if post.type == 'article'}
								Artikel
							{:else if post.type == 'comment'}
								Kommentar
							{:else}
								<span>Beitrag</span>
							{/if}
						</div>

						<h2 class="mt-3 text-lg font-semibold tracking-tight line-clamp-2">{post.title}</h2>

						<p class="mt-2 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
							{post.description}
						</p>

						<div class="mt-4">
							<span
								class="inline-flex items-center gap-1 text-sm font-medium text-accent group-hover:underline"
							>
								Weiterlesen
								<Icon name="arrow-right" classes="w-4 h-4" />
							</span>
						</div>
					</div>
				</a>
			{/each}
		{:catch err}
			<div class="sm:col-span-2 rounded-2xl border border-zinc-200/70 dark:border-zinc-800/70 p-6">
				<div class="flex items-start gap-3">
					<!-- Optional Icon -->
					<div class="mt-0.5 text-zinc-600 dark:text-zinc-400">
						<Icon name="info" />
					</div>

					<div>
						<div class="text-sm font-medium text-zinc-900 dark:text-zinc-100">
							Beiträge sind aktuell nicht verfügbar
						</div>

						<div class="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
							Der Blog konnte gerade nicht geladen werden. Bitte versuche es in ein paar Minuten
							erneut oder lade die Seite neu.
						</div>

						<!-- Actions -->
						<div class="mt-4 flex flex-wrap gap-2">
							<button
								on:click={() => location.reload()}
								class="inline-flex items-center rounded-xl border border-zinc-200/70 dark:border-zinc-800/70 px-3 py-1.5 text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100/70 dark:hover:bg-zinc-800/70 transition duration-200 ease-in-out hover:cursor-pointer"
							>
								Neu laden
							</button>

							<a
								href={resolve('/contact')}
								class="inline-flex items-center rounded-xl px-3 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition duration-200 ease-in-out"
							>
								Problem melden
							</a>
						</div>

						<!-- Social Hinweis -->
						<div class="mt-4 text-xs text-zinc-600 dark:text-zinc-400">
							Du findest aktuelle Updates auch auf meinen Social-Media-Kanälen.
						</div>

						<!-- Deine bestehende Komponente -->
						<div class="mt-2 max-w-fit">
							<SocialIcons />
						</div>

						<!-- Optional Debug -->
						{#if import.meta.env.DEV}
							<div class="mt-4 text-xs text-zinc-600 dark:text-zinc-400 break-all">
								{String(err)}
							</div>
						{/if}
					</div>
				</div>
			</div>
		{/await}
	</section>
</Skeleton>
