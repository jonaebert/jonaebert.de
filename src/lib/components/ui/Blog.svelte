<script lang="ts">
	import { resolve } from '$app/paths';
	import Image from '#lib/components/ui/Image.svelte';
	import { coverSrcset } from '#lib/util/cover.js';
	import Icon from '#lib/components/icons/Icon.svelte';
	import type { IconName } from '#lib/components/icons/Icon.svelte';
	import SocialIcons from './SocialIcons.svelte';
	import { je_cms_base_url } from '#lib/store.js';
	import type { PostWithCopyright } from '#lib/api/models.js';
	export let posts: PostWithCopyright[];
	/** true, wenn die Beiträge auf dem Server nicht geladen werden konnten. */
	export let failed = false;
	export let limit: number = 4;

	function coverUrl(item: PostWithCopyright): string | null {
		const cover = item?.cover;
		if (!cover) return null;

		const rel = cover.formats?.small?.url ?? cover.formats?.thumbnail?.url ?? cover.url ?? null;
		if (!rel) return null;
		if (rel.startsWith('http://') || rel.startsWith('https://')) return rel;

		return `${je_cms_base_url}${rel.startsWith('/') ? '' : '/'}${rel}`;
	}
</script>

<section class="grid gap-fib-21 sm:grid-cols-2">
	{#if failed}
		<div
			class="sm:col-span-2 rounded-fib-21 border border-zinc-200/70 dark:border-zinc-800/70 p-fib-21"
		>
			<div class="flex items-start gap-fib-13">
				<div class="mt-fib-2 text-zinc-600 dark:text-zinc-400">
					<Icon name="info" />
				</div>
				<div>
					<div class="text-fib-16 font-medium text-zinc-900 dark:text-zinc-100">
						Beiträge sind aktuell nicht verfügbar
					</div>
					<div class="mt-fib-5 text-fib-16 text-zinc-600 dark:text-zinc-400">
						Der Blog konnte gerade nicht geladen werden. Bitte versuche es in ein paar Minuten
						erneut oder lade die Seite neu.
					</div>
					<div class="mt-fib-21 flex flex-wrap gap-fib-8">
						<a
							href={resolve('/contact')}
							class="inline-flex items-center rounded-fib-13 px-fib-13 py-fib-5 text-fib-13 font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition duration-200 ease-in-out"
						>
							Problem melden
						</a>
					</div>
					<div class="mt-fib-21 text-fib-13 text-zinc-600 dark:text-zinc-400">
						Du findest aktuelle Updates auch auf meinen Social-Media-Kanälen.
					</div>
					<div class="mt-fib-8 max-w-fit">
						<SocialIcons />
					</div>
				</div>
			</div>
		</div>
	{:else}
		{#each posts.slice(0, limit) as post (post.id ?? post.documentId)}
			<a
				href={resolve('/blog/[blogslug]', { blogslug: post.documentId! })}
				class="group block rounded-fib-21 border border-zinc-200/70 dark:border-zinc-800/70 overflow-hidden bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 hover:dark:bg-zinc-800 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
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

				<div class="p-fib-21">
					<div
						class="inline-flex items-center gap-fib-8 text-fib-13 px-fib-13 py-fib-5 rounded-full bg-accent/10 text-accent border border-accent/30"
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

					<h2 class="mt-fib-13 text-fib-21 font-semibold tracking-tight line-clamp-2">
						{post.title}
					</h2>

					<p class="mt-fib-8 text-fib-16 text-zinc-600 dark:text-zinc-400 line-clamp-2">
						{post.description}
					</p>

					<div class="mt-fib-21">
						<span
							class="inline-flex items-center gap-fib-5 text-fib-16 font-medium text-accent group-hover:underline"
						>
							Weiterlesen
							<Icon name="arrow-right" classes="w-4 h-4" />
						</span>
					</div>
				</div>
			</a>
		{/each}
	{/if}
</section>
