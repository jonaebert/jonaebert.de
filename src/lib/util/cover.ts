// Verkleinerte Fassungen für Titelbilder aus dem CMS. Der Proxy unter /cms liefert
// Bilder mit ?w=… in diesen Breiten als WebP (src/lib/server/webp.ts).
export const COVER_WIDTHS = [320, 480, 800, 1200];
const CONVERTIBLE = /\.(avif|png|jpe?g|gif|tiff?)$/i;

/** srcset für ein Bild unter /cms/uploads/, sonst undefined (SVG, WebP, fremde Adressen). */
export function coverSrcset(src: string | null | undefined): string | undefined {
	if (!src || !src.includes('/cms/uploads/') || !CONVERTIBLE.test(src.split('?')[0])) {
		return undefined;
	}
	return COVER_WIDTHS.map((w) => `${src}?w=${w} ${w}w`).join(', ');
}

/** Breite des Titelbilds auf Beitrags- und Terminseiten: Spalte 8/12 ab 1024 Pixel. */
export const COVER_SIZES = '(min-width: 1024px) 800px, 100vw';

/** Breite der kleinen Vorschaubilder (Vorheriger/Nächster) in Pixeln. */
export const THUMB_SIZES = '64px';
