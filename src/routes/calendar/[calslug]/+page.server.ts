import type { PageServerLoad } from './$types';
import { api } from '#lib/api/index.js';
import type { CalendarEvent, CopyrightEntry, EventWithCopyright } from '#lib/api/models.js';
import { getCopyright } from '#lib/util/copyright.js';

function toTs(v: unknown): number {
	const d: Date | null = typeof v === 'string' ? new Date(v) : v instanceof Date ? v : null;
	const t: number = d ? d.getTime() : NaN;
	return Number.isFinite(t) ? t : 0;
}

export const load: PageServerLoad = async ({ fetch, params }) => {
	const client = api(fetch);

	// 1) aktuelles Event laden
	const eventSource: CalendarEvent = await client.get('/calendar/event/{event_id}', {
		params: { event_id: params.calslug }
	});

	// 1.1) Copyright laden (wenn cover vorhanden)
	let eventCopyright: CopyrightEntry | null = null;
	if (eventSource?.cover?.documentId) {
		try {
			eventCopyright = await getCopyright(eventSource?.cover?.documentId, fetch);
		} catch {
			// Copyright ist optional; ohne bleibt es null
		}
	}

	// 1.2) Event mit Copyright anreichern (eventCopyright ist null, wenn kein cover oder kein Copyright vorhanden)
	const event: EventWithCopyright = {
		...eventSource,
		copyright: eventCopyright
	};

	// 2) alle Events laden
	const events: CalendarEvent[] = await client.get('/calendar/events/');

	// 3) Chronologisch sortieren (start -> end -> subject)
	const sorted = [...events].sort((a, b) => {
		const as = toTs(a.start);
		const bs = toTs(b.start);
		if (as !== bs) return as - bs;

		const ae = toTs(a.end);
		const be = toTs(b.end);
		if (ae !== be) return ae - be;

		return String(a.subject ?? '').localeCompare(String(b.subject ?? ''));
	});

	// 4) Index finden: calslug == event_id (documentId)
	const currentId = String(event.documentId ?? params.calslug);
	const idx = sorted.findIndex((e) => String(e.documentId) === currentId);

	const previousEventSource = idx > 0 ? sorted[idx - 1] : null;
	const nextEventSource = idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : null;

	// 5) prev/next mit Copyright anreichern (wenn cover vorhanden)
	let previousEventCopyright: CopyrightEntry | null = null;
	if (previousEventSource?.id !== undefined && previousEventSource?.cover?.documentId) {
		try {
			previousEventCopyright = await getCopyright(previousEventSource?.cover?.documentId, fetch);
		} catch {
			// Copyright ist optional; ohne bleibt es null
		}
	}
	const previousEvent: EventWithCopyright = {
		...previousEventSource,
		copyright: previousEventCopyright
	};

	let nextEventCopyright: CopyrightEntry | null = null;
	if (nextEventSource?.id !== undefined && nextEventSource?.cover?.documentId) {
		try {
			nextEventCopyright = await getCopyright(nextEventSource?.cover?.documentId, fetch);
		} catch {
			// Copyright ist optional; ohne bleibt es null
		}
	}
	const nextEvent: EventWithCopyright = {
		...nextEventSource,
		copyright: nextEventCopyright
	};

	return {
		event,
		previousEvent,
		nextEvent
	};
};
