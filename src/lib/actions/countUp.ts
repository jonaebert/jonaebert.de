/**
 * Zählt eine Zahl beim ersten Einscrollen kurz von 1 bis zum Zielwert hoch (Datumskreise der Termine).
 * Ohne JavaScript oder mit „Bewegung reduzieren“ bleibt einfach der Zielwert stehen.
 */
export function countUp(node: HTMLElement, duration = 600) {
	const target = Number(node.textContent?.trim());
	if (
		!Number.isFinite(target) ||
		target < 2 ||
		typeof IntersectionObserver === 'undefined' ||
		matchMedia('(prefers-reduced-motion: reduce)').matches
	)
		return {};

	let frame = 0;
	const io = new IntersectionObserver(
		(entries) => {
			if (!entries.some((e) => e.isIntersecting)) return;
			io.disconnect();
			const start = performance.now();
			const step = (now: number) => {
				const t = Math.min(1, (now - start) / duration);
				node.textContent = String(Math.max(1, Math.round(target * (1 - (1 - t) ** 3))));
				if (t < 1) frame = requestAnimationFrame(step);
			};
			node.textContent = '1';
			frame = requestAnimationFrame(step);
		},
		{ threshold: 0.6 }
	);
	io.observe(node);

	return {
		destroy() {
			io.disconnect();
			cancelAnimationFrame(frame);
		}
	};
}
