import { config } from 'dotenv';
import { execSync } from 'node:child_process';

// .env.local hat Vorrang (siehe README), .env dient als Fallback
config({ path: ['.env.local', '.env'], quiet: true });

// Determine the base URL for the API from environment variables
const base = process.env.JE_API_BASE_URL ?? process.env.VITE_JE_API_BASE_URL ?? '';

if (!base) {
	console.error('Missing JE_API_BASE_URL (set it in .env.local, .env or the environment)');
	process.exit(1);
}

// Construct the full URL to the OpenAPI JSON
const url = new URL('openapi.json', base.endsWith('/') ? base : base + '/').toString();

console.log('Generating OpenAPI types from:', url);

// Execute the openapi-typescript command to generate the types
execSync(`npx openapi-typescript "${url}" -o src/lib/api/openapi.ts`, { stdio: 'inherit' });
