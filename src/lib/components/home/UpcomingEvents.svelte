<script lang="ts">
	import { resolve } from '$app/paths';
	// „Termine“ auf der Startseite: die nächsten drei Termine mit Datum im Kreis, auf Wunsch weitere.
	import Skeleton from 'boneyard-js/svelte';
	import '#lib/bones/index.js';
	import { onDestroy, onMount } from 'svelte';
	import { FormatDate } from '#lib/util/date.js';
	import type { EventWithCopyright } from '#lib/api/models.js';
	import { isThenable } from '#lib/util/pending.js';
	import { INITIAL, PAGE, SHOWN, fetchMore } from '#lib/util/more.js';

	export let events: EventWithCopyright[] | Promise<EventWithCopyright[]>;

	let loading = isThenable(events);
	// Die Startseite liefert die ersten Termine; „Weitere Termine“ holt jeweils ein paar mehr beim Server.
	let base: EventWithCopyright[] = [];
	let extra: EventWithCopyright[] = [];
	let visible = SHOWN;
	let done = false;
	let busy = false;
	let failed = false;

	// Gemeinsame Uhrzeit für Auswahl und „jetzt“-Anzeige; wird jede Minute aktualisiert.
	let now = new Date();
	let timer: ReturnType<typeof setInterval> | undefined;
	onMount(() => (timer = setInterval(() => (now = new Date()), 60_000)));
	onDestroy(() => clearInterval(timer));
	$: track(events);

	function track(value: unknown) {
		loading = isThenable(value);
		if (isThenable<EventWithCopyright[]>(value))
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
		// Reichen die geladenen Termine nicht (plus einer zum Erkennen, ob es mehr gibt), nachladen
		if (total > visible || done) return;
		busy = true;
		failed = false;
		try {
			const have = base.length + extra.length;
			const res = await fetchMore<EventWithCopyright>('events', have, visible + 1);
			const known = new Set([...base, ...extra].map((e) => e.documentId));
			extra = [...extra, ...res.items.filter((e) => !known.has(e.documentId))];
			done = res.exhausted;
		} catch {
			failed = true;
			visible = Math.max(SHOWN, visible - PAGE);
		} finally {
			busy = false;
		}
	}

	const endOf = (e: EventWithCopyright) =>
		e.end ? new Date(e.end) : new Date(new Date(e.start as string).getTime() + 90 * 60 * 1000);

	// Kommende Termine zuerst (aufsteigend); gibt es keine, die jüngsten vergangenen.
	function pick(list: EventWithCopyright[], now: Date) {
		const valid = list.filter(
			(e) => e?.start && e.state !== 'cancelled' && e.state !== 'tentative'
		);
		const upcoming = valid
			.filter((e) => endOf(e) >= now)
			.sort(
				(a, b) => new Date(a.start as string).getTime() - new Date(b.start as string).getTime()
			);
		if (upcoming.length) return { items: upcoming, upcoming: true };
		return {
			items: valid.sort(
				(a, b) => new Date(b.start as string).getTime() - new Date(a.start as string).getTime()
			),
			upcoming: false
		};
	}

	const live = (e: EventWithCopyright, now: Date) =>
		new Date(e.start as string) <= now && now <= endOf(e);
	const circle = [
		'bg-grashalm text-tanne-deep',
		'bg-klee text-white',
		'bg-[var(--bubble-highlight)] text-tanne'
	];
</script>

<section id="events" aria-labelledby="events-title">
	<h2 id="events-title" class="section-title section-bar">Termine</h2>

	<Skeleton name="home-events" {loading}>
		<div class="mt-5 grid gap-3">
			{#await events}
				<div class="min-h-48"></div>
			{:then es}
				{@const sel = pick([...es, ...extra], now)}
				{#if sel.items.length === 0}
					<p class="card-muted p-5 text-sm text-zinc-600 dark:text-zinc-400">Keine Termine.</p>
				{/if}
				{#each sel.items as e, i (e.id ?? e.documentId)}
					{#if i < visible}
						<a
							href={resolve('/calendar/[calslug]', { calslug: e.documentId! })}
							class="card flex items-center gap-4 p-3 pr-5 transition-colors hover:bg-zinc-50 sm:p-4 dark:hover:bg-zinc-900/60"
						>
							<span
								class={`flex size-16 shrink-0 flex-col items-center justify-center rounded-full leading-none ${circle[i % 3]}`}
								aria-hidden="true"
							>
								<span class="text-2xl font-extrabold">{new Date(e.start as string).getDate()}</span>
								<span class="mt-0.5 text-xs font-semibold uppercase">
									{new Date(e.start as string)
										.toLocaleDateString('de-DE', { month: 'short' })
										.replace('.', '')}
								</span>
							</span>
							<span class="min-w-0 flex-1">
								<span class="card-title line-clamp-2 block">{e.subject}</span>
								<span class="mt-0.5 block text-sm text-zinc-600 dark:text-zinc-400">
									{FormatDate(e.start, 'date')} · {FormatDate(e.start, 'time')}{#if e.location}
										· {e.location}{/if}
								</span>
							</span>
							{#if live(e, now)}
								<span
									class="inline-flex shrink-0 items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs text-accent"
								>
									<span class="h-2 w-2 rounded-full bg-accent"></span>
									jetzt
								</span>
							{/if}
						</a>
					{/if}
				{/each}
				{#if sel.items.length > SHOWN || !done}
					<div class="mt-1 flex flex-wrap items-center gap-3">
						{#if sel.items.length > visible || !done}
							<button
								type="button"
								class="btn btn-secondary"
								disabled={busy}
								on:click={() => more(sel.items.length)}
							>
								{busy ? 'Lädt …' : 'Weitere Termine'}
							</button>
						{:else if sel.items.length > SHOWN}
							<button type="button" class="btn btn-secondary" on:click={() => (visible = SHOWN)}>
								Weniger Termine
							</button>
						{/if}
						{#if failed}
							<p role="alert" class="text-sm text-zinc-600 dark:text-zinc-400">
								Weitere Termine konnten gerade nicht geladen werden.
							</p>
						{/if}
					</div>
				{/if}
			{:catch}
				<p class="card-muted p-5 text-sm text-zinc-600 dark:text-zinc-400">
					Die Termine konnten gerade nicht geladen werden. Bitte lade die Seite später neu.
				</p>
			{/await}
		</div>
	</Skeleton>
</section>
