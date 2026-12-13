import type { RequestHandler } from './$types';
import { apiBaseUrl } from '#lib/server/env.js';

export const GET: RequestHandler = async ({ params, fetch }) => {
	const res = await fetch(
		`${apiBaseUrl()}/calendar/event/${encodeURIComponent(params.calslug)}/ics`
	);

	return new Response(res.body, {
		status: res.status,
		headers: { 'content-type': res.headers.get('content-type') ?? 'text/calendar' }
	});
};
