/** Größe der ersten Anfrage (3 sichtbar plus 1 zum Erkennen, ob es mehr gibt) und jedes Nachladens. */
export const INITIAL = 4;
export const PAGE = 4;
export const SHOWN = 3;

/**
 * Holt weitere Einträge für die Startseite beim Server (`/home-more/posts|events`).
 * `have` = so viele Einträge hat die Liste schon, `want` = so viele sollen es insgesamt sein.
 */
export async function fetchMore<T>(
	kind: 'posts' | 'events',
	have: number,
	want: number
): Promise<{ items: T[]; exhausted: boolean }> {
	const res = await fetch(`/home-more/${kind}?limit=${want}&skip=${have}`);
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	return res.json();
}
