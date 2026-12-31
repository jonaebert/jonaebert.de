<script lang="ts">
	import { resolve } from '$app/paths';
	// „Neueste Beiträge“ auf der Startseite: ein großer aktueller Beitrag, zwei kleinere,
	// auf Wunsch weitere. Die Beiträge kommen fertig vom Server (kurz zwischengespeichert).
	import { FormatDate } from '#lib/util/date.js';
	import Icon from '#lib/components/icons/Icon.svelte';
	import type { PostWithCopyright } from '#lib/api/models.js';
	import { INITIAL, PAGE, SHOWN, fetchMore } from '#lib/util/more.js';

	export let posts: PostWithCopyright[];
	/** true, wenn die Beiträge auf dem Server nicht geladen werden konnten. */
	export let failed = false;

	// Die Startseite liefert die ersten Beiträge; „Weitere Beiträge“ holt jeweils ein paar mehr beim Server.
	let base: PostWithCopyright[] = [];
	let extra: PostWithCopyright[] = [];
	let visible = SHOWN;
	let done = false;
	let busy = false;
	let moreFailed = false;
	// Neue Liste vom Server: Anzeige zurücksetzen
	$: {
		base = posts;
		extra = [];
		visible = SHOWN;
		done = posts.length < INITIAL;
	}

	async function more(total: number) {
		if (busy) return;
		visible += PAGE;
		// Reichen die geladenen Einträge nicht (plus einer zum Erkennen, ob es mehr gibt), nachladen
		if (total > visible || done) return;
		busy = true;
		moreFailed = false;
		try {
			const have = base.length + extra.length;
			const res = await fetchMore<PostWithCopyright>('posts', have, visible + 1);
			const known = new Set([...base, ...extra].map((p) => p.documentId));
			extra = [...extra, ...res.items.filter((p) => !known.has(p.documentId))];
			done = res.exhausted;
		} catch {
			moreFailed = true;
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
	$: sorted = byNewest([...posts, ...extra]);
</script>

<section class="reveal" id="posts" aria-labelledby="posts-title">
	<h2 id="posts-title" class="section-title section-bar">Neueste Beiträge</h2>

	<div class="mt-fib-21 grid gap-fib-13 sm:grid-cols-2">
		{#if failed}
			<div
				role="status"
				class="card-muted p-fib-21 text-fib-16 text-zinc-600 sm:col-span-2 dark:text-zinc-400"
			>
				Die Beiträge konnten gerade nicht geladen werden. Bitte lade die Seite später neu.
			</div>
		{:else}
			{#if sorted.length === 0}
				<p class="card-muted p-fib-21 text-fib-16 text-zinc-600 sm:col-span-2 dark:text-zinc-400">
					Noch keine Beiträge.
				</p>
			{/if}
			{#each sorted as post, i (post.id ?? post.documentId)}
				{#if i === 0}
					<a
						href={resolve('/blog/[blogslug]', { blogslug: post.documentId! })}
						class="group relative block overflow-hidden rounded-fib-21 bg-tanne p-fib-21 text-white sm:col-span-2 sm:p-fib-34"
					>
						<span
							class="pointer-events-none absolute -right-fib-55 -bottom-fib-55 size-fib-144 rounded-full bg-grashalm opacity-80 sm:size-fib-233"
							aria-hidden="true"
						></span>
						<div class="relative max-w-xl pb-fib-34 sm:pb-fib-13">
							<div class="eyebrow-on-image">
								<span class="eyebrow-dot"></span>
								{label(post.type as string | undefined)} · {FormatDate(post.createdAt, 'date')}
							</div>
							<h3
								class="mt-fib-13 text-fib-21 font-extrabold tracking-tight text-balance sm:text-fib-34"
							>
								{post.title}
							</h3>
							{#if post.description}
								<p class="mt-fib-13 line-clamp-3 text-white/85">{post.description}</p>
							{/if}
							<span
								class="mt-fib-21 inline-flex items-center gap-fib-5 font-medium group-hover:underline"
							>
								Weiterlesen
								<Icon name="arrow-right" classes="h-4 w-4" />
							</span>
						</div>
					</a>
				{:else if i < visible}
					<a
						href={resolve('/blog/[blogslug]', { blogslug: post.documentId! })}
						class="card group block p-fib-21 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/60"
					>
						<div class="text-fib-13 text-zinc-600 dark:text-zinc-400">
							{label(post.type as string | undefined)} · {FormatDate(post.createdAt, 'date')}
						</div>
						<h3 class="card-title mt-fib-8 line-clamp-2">{post.title}</h3>
						{#if post.description}
							<p class="mt-fib-8 line-clamp-2 text-fib-16 text-zinc-600 dark:text-zinc-400">
								{post.description}
							</p>
						{/if}
						<span
							class="mt-fib-13 inline-flex items-center gap-fib-5 text-fib-16 font-medium text-accent group-hover:underline"
						>
							Weiterlesen
							<Icon name="arrow-right" classes="h-4 w-4" />
						</span>
					</a>
				{/if}
			{/each}
			{#if sorted.length > SHOWN}
				<div class="flex flex-wrap items-center gap-fib-13 sm:col-span-2">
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
					{#if moreFailed}
						<p role="alert" class="text-fib-16 text-zinc-600 dark:text-zinc-400">
							Weitere Beiträge konnten gerade nicht geladen werden.
						</p>
					{/if}
				</div>
			{/if}
		{/if}
	</div>
</section>
