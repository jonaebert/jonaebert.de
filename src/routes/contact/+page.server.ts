import type { PageServerLoad } from './$types';
import { turnstileSiteKey } from '#lib/server/env.js';

export const load: PageServerLoad = async () => ({
	turnstileSiteKey: turnstileSiteKey()
});
