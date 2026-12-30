// Verkleinerte Fassungen für Titelbilder aus dem CMS. Der Proxy unter /cms liefert
// Bilder mit ?w=… in diesen Breiten als WebP (src/lib/server/webp.ts).
export const COVER_WIDTHS = [320, 480, 800, 1200];
const CONVERTIBLE = /\.(avif|png|jpe?g|gif|tiff?)$/i;

// Von Strapi schon verkleinerte Fassungen (thumbnail_, small_, medium_, large_). Dort
// würde ?w=… nur dieselbe Größe liefern (Bilder werden nie vergrößert), die Breitenangabe
// im srcset wäre falsch.
const RESIZED_BY_CMS = /^(thumbnail|small|medium|large)_/;

/**
 * srcset für ein Originalbild unter /cms/uploads/, sonst undefined (SVG, WebP, fremde
 * Adressen und vom CMS schon verkleinerte Fassungen).
 */
export function coverSrcset(src: string | null | undefined): string | undefined {
	if (!src || !src.includes('/cms/uploads/')) return undefined;
	const path = src.split('?')[0];
	if (!CONVERTIBLE.test(path) || RESIZED_BY_CMS.test(path.split('/').pop() ?? '')) return undefined;
	return COVER_WIDTHS.map((w) => `${src}?w=${w} ${w}w`).join(', ');
}

/** Breite des Titelbilds auf Beitrags- und Terminseiten: Spalte 8/12 ab 1024 Pixel. */
export const COVER_SIZES = '(min-width: 1024px) 800px, 100vw';

/** Breite der kleinen Vorschaubilder (Vorheriger/Nächster) in Pixeln. */
export const THUMB_SIZES = '64px';

/**
 * Adresse des Titelbilds für Vorschauen (og:image): bei CMS-Originalen die 1200 Pixel breite
 * WebP-Fassung vom Proxy, sonst unverändert. Passt zur Open-Graph-Größe 1200 x 630.
 */
export function ogImageSrc(src: string | null | undefined): string | undefined {
	if (!src) return undefined;
	const srcset = coverSrcset(src);
	return srcset ? `${src.split('?')[0]}?w=1200` : src;
}
