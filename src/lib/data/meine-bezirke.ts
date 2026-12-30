// Hier werden die Stadtbezirke gepflegt, die auf der Startseite eingefärbt sind.
// Bei künftigen Wahlen genügt es, diese Liste anzupassen (Nummern siehe stadtbezirke.ts).
export type MeinBezirk = {
	num: string;
	/** Farbe der Fläche: klee = Stadtbezirksrat, grashalm = Betreuungswahlkreis im Rat */
	farbe: 'klee' | 'grashalm';
	gremium: string;
	text: string;
};

export const meineBezirke: MeinBezirk[] = [
	{
		num: '211',
		farbe: 'grashalm',
		gremium: 'Rat der Stadt Braunschweig',
		text: 'Betreuungswahlkreis im Rat (Wahlbereich 21, Braunschweig Südost). Hier habe ich kandidiert, Platz 2 auf der Liste.'
	},
	{
		num: '212',
		farbe: 'grashalm',
		gremium: 'Rat der Stadt Braunschweig',
		text: 'Betreuungswahlkreis im Rat (Wahlbereich 21, Braunschweig Südost). Hier habe ich kandidiert, Platz 2 auf der Liste.'
	},
	{
		num: '322',
		farbe: 'klee',
		gremium: 'Stadtbezirksrat',
		text: 'Mitglied im Stadtbezirksrat und Fraktionsvorsitz Bündnis 90/Die Grünen, Platz 1. Zum Bezirk gehören Wenden, Veltenhof, Thune, Rühme und Harxbüttel.'
	}
];
