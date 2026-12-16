// Gemeinsamer Einstieg für boneyard: registriert die generierten Bones (registry.ts, wird vom
// boneyard-Vite-Plugin überschrieben) und setzt die Darstellung. Die Farben passen zu
// boneyard.config.json und den Designregeln (neutrales Zinc, keine Schatten).
import { configureBoneyard } from 'boneyard-js/svelte';
import './registry.js';

configureBoneyard({
	color: '#e4e4e7',
	darkColor: '#27272a',
	animate: 'shimmer'
});
