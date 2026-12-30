const { defineConfig, globalIgnores } = require('eslint/config');

const tsParser = require('@typescript-eslint/parser');
const typescriptEslint = require('@typescript-eslint/eslint-plugin');
const globals = require('globals');
const svelte = require('eslint-plugin-svelte');
const svelteParser = require('svelte-eslint-parser');
const js = require('@eslint/js');
const prettier = require('eslint-config-prettier');

module.exports = defineConfig([
	js.configs.recommended,
	...typescriptEslint.configs['flat/recommended'],
	...svelte.configs['flat/recommended'],
	prettier,
	...svelte.configs['flat/prettier'],
	{
		languageOptions: {
			sourceType: 'module',
			ecmaVersion: 2020,
			globals: {
				...globals.browser,
				...globals.node,
				// per vite define gesetzt (vite.config.ts)
				__APP_VERSION__: 'readonly'
			}
		}
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: {
			parser: svelteParser,
			parserOptions: {
				parser: tsParser,
				extraFileExtensions: ['.svelte']
			}
		}
	},
	{
		// Alle früheren Warnungen sind behoben; neue Verstöße blockieren jetzt den Lint-Check.
		rules: {
			'@typescript-eslint/no-explicit-any': 'error',
			'svelte/no-navigation-without-resolve': 'error',
			'svelte/require-each-key': 'error',
			// Beitragstexte aus dem CMS werden vorher mit sanitize-html bereinigt
			'svelte/no-at-html-tags': 'error',
			// toter Code und Altlasten in Seiten; Aufräumen ändert Verhalten, daher getrennt
			'@typescript-eslint/no-unused-vars': 'error',
			'@typescript-eslint/no-unused-expressions': 'error',
			'no-empty': 'error',
			'no-useless-assignment': 'error',
			'svelte/no-immutable-reactive-statements': 'error',
			'svelte/no-reactive-reassign': 'error',
			'svelte/no-unused-svelte-ignore': 'error'
		}
	},
	{
		files: ['**/*.cjs'],
		rules: { '@typescript-eslint/no-require-imports': 'off' }
	},
	globalIgnores([
		'**/.DS_Store',
		'**/node_modules',
		'build',
		'.svelte-kit',
		'package',
		'**/.env',
		'**/.env.*',
		'!**/.env.example',
		'**/pnpm-lock.yaml',
		'**/package-lock.json',
		'**/yarn.lock'
	])
]);
