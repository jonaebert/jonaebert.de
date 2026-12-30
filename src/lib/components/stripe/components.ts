import type { Component } from 'svelte';
import Text from './Text.svelte';
import Quote from './Quote.svelte';
import Image from './Image.svelte';
import Slider from './Slider.svelte';

export const components: Record<string, Component<never>> = {
	'shared.text': Text,
	'shared.quote': Quote,
	'shared.media': Image,
	'shared.slider': Slider
};
