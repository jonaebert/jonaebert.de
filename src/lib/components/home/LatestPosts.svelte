<script lang="ts">
	import { resolve } from '$app/paths';
	// „Neueste Beiträge“ auf der Startseite: ein großer aktueller Beitrag, zwei kleinere,
	// auf Wunsch weitere. Die Beiträge kommen gestreamt (Promise); boneyard zeigt bis dahin Bones.
	import Skeleton from 'boneyard-js/svelte';
	import '#lib/bones/index.js';
	import { FormatDate } from '#lib/util/date.js';
	import Icon from '#lib/components/icons/Icon.svelte';
	import type { PostWithCopyright } from '#lib/api/models.js';
	import { isThenable } from '#lib/util/pending.js';
	import { INITIAL, PAGE, SHOWN, fetchMore } from '#lib/util/more.js';

	export let posts: PostWithCopyright[] | Promise<PostWithCopyright[]>;

	let loading = isThenable(posts);
	// Die Startseite liefert die ersten Beiträge; „Weitere Beiträge“ holt jeweils ein paar mehr beim Server.
	let base: PostWithCopyright[] = [];
	let extra: PostWithCopyright[] = [];
	let visible = SHOWN;
	let done = false;
	let busy = false;
	let failed = false;
	$: track(posts);

	function track(value: unknown) {
		loading = isThenable(value);
		if (isThenable<PostWithCopyright[]>(value))
			value.then(
				(list) => {
					base = list;
					extra = [];
					visible = SHOWN;
					done = list.length < INITIAL;
					loading = false;
				},
				() => (loading = false)
			);
	}

	async function more(total: number) {
		if (busy) return;
		visible += PAGE;
		// Reichen die geladenen Einträge nicht (plus einer zum Erkennen, ob es mehr gibt), nachladen
		if (total > visible || done) return;
		busy = true;
		failed = false;
		try {
			const have = base.length + extra.length;
			const res = await fetchMore<PostWithCopyright>('posts', have, visible + 1);
			const known = new Set([...base, ...extra].map((p) => p.documentId));
			extra = [...extra, ...res.items.filter((p) => !known.has(p.documentId))];
			done = res.exhausted;
		} catch {
			failed = true;
			visible = Math.max(SHOWN, visible - PAGE);
		} finally {
			busy = false;
		}
	}

	const label = (type?: string) =>
		type === 'article' ? 'Artikel' : type === 'comment' ? 'Kommentar' : 'Beitrag';

	const byNewest = (list: PostWithCopyright[]) =>
		[...list]
			.filter(Boolean)
			.sort((a, b) => new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime());
</script>

<section id="posts" aria-labelledby="posts-title">
	<h2 id="posts-title" class="section-title section-bar">Neueste Beiträge</h2>

	<Skeleton name="home-posts" {loading}>
		<div class="mt-5 grid gap-4 sm:grid-cols-2">
			{#await posts}
				<div class="min-h-64 sm:col-span-2"></div>
			{:then ps}
				{@const sorted = byNewest([...ps, ...extra])}
				{#if sorted.length === 0}
					<p class="card-muted p-5 text-sm text-zinc-600 sm:col-span-2 dark:text-zinc-400">
						Noch keine Beiträge.
					</p>
				{/if}
				{#each sorted as post, i (post.id ?? post.documentId)}
					{#if i === 0}
						<a
							href={resolve('/blog/[blogslug]', { blogslug: post.documentId! })}
							class="group relative block overflow-hidden rounded-2xl bg-tanne p-6 text-white sm:col-span-2 sm:p-8"
						>
							<span
								class="pointer-events-none absolute -right-16 -bottom-16 size-44 rounded-full bg-grashalm opacity-80 sm:size-56"
								aria-hidden="true"
							></span>
							<div class="relative max-w-xl pb-10 sm:pb-4">
								<div class="eyebrow-on-image">
									<span class="eyebrow-dot"></span>
									{label(post.type as string | undefined)} · {FormatDate(post.createdAt, 'date')}
								</div>
								<h3 class="mt-4 text-2xl font-extrabold tracking-tight text-balance sm:text-4xl">
									{post.title}
								</h3>
								{#if post.description}
									<p class="mt-3 line-clamp-3 text-white/85">{post.description}</p>
								{/if}
								<span class="mt-5 inline-flex items-center gap-1 font-medium group-hover:underline">
									Weiterlesen
									<Icon name="arrow-right" classes="h-4 w-4" />
								</span>
							</div>
						</a>
					{:else if i < visible}
						<a
							href={resolve('/blog/[blogslug]', { blogslug: post.documentId! })}
							class="card group block p-5 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/60"
						>
							<div class="text-xs text-zinc-600 dark:text-zinc-400">
								{label(post.type as string | undefined)} · {FormatDate(post.createdAt, 'date')}
							</div>
							<h3 class="card-title mt-2 line-clamp-2">{post.title}</h3>
							{#if post.description}
								<p class="mt-2 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
									{post.description}
								</p>
							{/if}
							<span
								class="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent group-hover:underline"
							>
								Weiterlesen
								<Icon name="arrow-right" classes="h-4 w-4" />
							</span>
						</a>
					{/if}
				{/each}
				{#if sorted.length > SHOWN}
					<div class="flex flex-wrap items-center gap-3 sm:col-span-2">
						{#if sorted.length > visible || !done}
							<button
								type="button"
								class="btn btn-secondary"
								disabled={busy}
								on:click={() => more(sorted.length)}
							>
								{busy ? 'Lädt …' : 'Weitere Beiträge'}
							</button>
						{:else}
							<button type="button" class="btn btn-secondary" on:click={() => (visible = SHOWN)}>
								Weniger Beiträge
							</button>
						{/if}
						{#if failed}
							<p role="alert" class="text-sm text-zinc-600 dark:text-zinc-400">
								Weitere Beiträge konnten gerade nicht geladen werden.
							</p>
						{/if}
					</div>
				{/if}
			{:catch}
				<div class="card-muted p-5 text-sm text-zinc-600 sm:col-span-2 dark:text-zinc-400">
					Die Beiträge konnten gerade nicht geladen werden. Bitte lade die Seite später neu.
				</div>
			{/await}
		</div>
	</Skeleton>
</section>
