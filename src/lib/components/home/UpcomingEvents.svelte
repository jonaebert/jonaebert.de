<script lang="ts">
	import { resolve } from '$app/paths';
	// „Termine“ auf der Startseite: die nächsten drei Termine mit Datum im Kreis, auf Wunsch weitere.
	import { onDestroy, onMount } from 'svelte';
	import { FormatDate } from '#lib/util/date.js';
	import type { EventWithCopyright } from '#lib/api/models.js';
	import { countUp } from '#lib/actions/countUp.js';
	import { INITIAL, PAGE, SHOWN, fetchMore } from '#lib/util/more.js';

	export let events: EventWithCopyright[];
	/** true, wenn die Termine auf dem Server nicht geladen werden konnten. */
	export let failed = false;

	// Die Startseite liefert die ersten Termine; „Weitere Termine“ holt jeweils ein paar mehr beim Server.
	let base: EventWithCopyright[] = [];
	let extra: EventWithCopyright[] = [];
	let visible = SHOWN;
	let done = false;
	let busy = false;
	let moreFailed = false;

	// Gemeinsame Uhrzeit für Auswahl und „jetzt“-Anzeige; wird jede Minute aktualisiert.
	let now = new Date();
	let timer: ReturnType<typeof setInterval> | undefined;
	onMount(() => (timer = setInterval(() => (now = new Date()), 60_000)));
	onDestroy(() => clearInterval(timer));
	// Neue Liste vom Server: Anzeige zurücksetzen
	$: {
		base = events;
		extra = [];
		visible = SHOWN;
		done = events.length < INITIAL;
	}
	$: sel = pick([...events, ...extra], now);

	async function more(total: number) {
		if (busy) return;
		visible += PAGE;
		// Reichen die geladenen Termine nicht (plus einer zum Erkennen, ob es mehr gibt), nachladen
		if (total > visible || done) return;
		busy = true;
		moreFailed = false;
		try {
			const have = base.length + extra.length;
			const res = await fetchMore<EventWithCopyright>('events', have, visible + 1);
			const known = new Set([...base, ...extra].map((e) => e.documentId));
			extra = [...extra, ...res.items.filter((e) => !known.has(e.documentId))];
			done = res.exhausted;
		} catch {
			moreFailed = true;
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

<section class="reveal" id="events" aria-labelledby="events-title">
	<h2 id="events-title" class="section-title section-bar">Termine</h2>

	<div class="mt-fib-21 grid gap-fib-13">
		{#if failed}
			<p role="status" class="card-muted p-fib-21 text-fib-16 text-zinc-600 dark:text-zinc-400">
				Die Termine konnten gerade nicht geladen werden. Bitte lade die Seite später neu.
			</p>
		{:else}
			{#if sel.items.length === 0}
				<p class="card-muted p-fib-21 text-fib-16 text-zinc-600 dark:text-zinc-400">
					Keine Termine.
				</p>
			{/if}
			{#each sel.items as e, i (e.id ?? e.documentId)}
				{#if i < visible}
					<a
						href={resolve('/calendar/[calslug]', { calslug: e.documentId! })}
						class="card flex items-center gap-fib-13 p-fib-21 transition-colors sm:gap-fib-21 hover:bg-zinc-50 dark:hover:bg-zinc-900/60"
					>
						<!-- 64 px: bewusste Zwischenstufe, 55 px ist für Zahl und Monat zu knapp -->
						<span
							class={`flex size-16 shrink-0 flex-col items-center justify-center rounded-full leading-none ${circle[i % 3]}`}
							aria-hidden="true"
						>
							<span class="text-fib-21 font-extrabold tabular-nums" use:countUp>
								{new Date(e.start as string).getDate()}
							</span>
							<span class="mt-fib-2 text-fib-13 font-semibold uppercase">
								{new Date(e.start as string)
									.toLocaleDateString('de-DE', { month: 'short' })
									.replace('.', '')}
							</span>
						</span>
						<span class="min-w-0 flex-1">
							<span class="card-title line-clamp-2 block text-fib-16 sm:text-fib-21">
								{e.subject}
							</span>
							<span class="mt-fib-2 block text-fib-16 text-zinc-600 dark:text-zinc-400">
								{FormatDate(e.start, 'date')} · {FormatDate(e.start, 'time')}{#if e.location}
									· {e.location}{/if}
							</span>
						</span>
						{#if live(e, now)}
							<span
								class="inline-flex shrink-0 items-center gap-fib-8 rounded-full border border-accent/30 bg-accent/10 px-fib-13 py-fib-5 text-fib-13 text-accent"
							>
								<span class="h-fib-8 w-fib-8 rounded-full bg-accent"></span>
								jetzt
							</span>
						{/if}
					</a>
				{/if}
			{/each}
			{#if sel.items.length > SHOWN || !done}
				<div class="mt-fib-5 flex flex-wrap items-center gap-fib-13">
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
					{#if moreFailed}
						<p role="alert" class="text-fib-16 text-zinc-600 dark:text-zinc-400">
							Weitere Termine konnten gerade nicht geladen werden.
						</p>
					{/if}
				</div>
			{/if}
		{/if}
	</div>
</section>
