/**
 * Einblenden beim Scrollen für Browser ohne CSS-Scroll-Timeline (Firefox vor Version 159, ältere Safari).
 * Mit Unterstützung übernimmt das reine CSS (.reveal in app.css), mit „Bewegung reduzieren“ passiert nichts.
 * Nur Elemente unterhalb des sichtbaren Bereichs werden versteckt, damit beim Laden nichts flackert.
 * Ein Scroll-Listener (statt IntersectionObserver) deckt auch Sprünge ab, etwa über einen Anker.
 */
export function setupRevealFallback(): () => void {
	if (
		CSS.supports('animation-timeline: view()') ||
		matchMedia('(prefers-reduced-motion: reduce)').matches
	)
		return () => {};

	const threshold = () => window.innerHeight * 0.92;
	let pending = [...document.querySelectorAll<HTMLElement>('.reveal:not(.reveal-js)')].filter(
		(el) => el.getBoundingClientRect().top >= threshold()
	);
	for (const el of pending) el.classList.add('reveal-js');

	let frame = 0;
	const check = () => {
		frame = 0;
		const limit = threshold();
		pending = pending.filter((el) => {
			if (el.getBoundingClientRect().top >= limit) return true;
			el.classList.add('reveal-js-in');
			return false;
		});
		if (!pending.length) stopListening();
	};
	const stopListening = () => {
		window.removeEventListener('scroll', onScroll);
		window.removeEventListener('resize', onScroll);
	};
	const onScroll = () => {
		if (!frame) frame = requestAnimationFrame(check);
	};
	if (pending.length) {
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });
	}

	return () => {
		stopListening();
		cancelAnimationFrame(frame);
		// Noch versteckte Elemente freigeben, damit das nächste Setup (z. B. bei Navigation auf dieselbe Seite) sie wieder übernimmt.
		for (const el of pending) el.classList.remove('reveal-js');
	};
}
